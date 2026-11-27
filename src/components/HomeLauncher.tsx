import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Calculator,
  Download,
  HeartHandshake,
  HeartPulse,
  IdCard,
  Image as ImageIcon,
  Landmark,
  Laptop,
  MessageSquareText,
  Phone,
  Pill,
  Radio,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  AppId,
  CulturalEvent,
  MedicationItem,
  NoteMessage,
  OSSettings,
  PublicServiceTab,
  SocialEvent,
  SocialPost,
} from '../types';
import { isSpeechSupported } from '../utils/speech';

interface HomeLauncherProps {
  settings: OSSettings;
  medications: MedicationItem[];
  messages: NoteMessage[];
  socialPosts: SocialPost[];
  socialEvents: SocialEvent[];
  culturalEvents: CulturalEvent[];
  onOpenApp: (app: AppId) => void;
  onOpenPublicService: (tab: PublicServiceTab) => void;
  onOpenEmergency: () => void;
  onOpenOSGuide: () => void;
  isSpeaking: boolean;
  onSpeakDailySummary: () => void;
  onStopSpeech: () => void;
  pwaInstallable: boolean;
  pwaInstalled: boolean;
  isIOS: boolean;
  onInstallPWA: () => void;
}

export const HomeLauncher: React.FC<HomeLauncherProps> = ({
  settings,
  medications,
  messages,
  socialPosts,
  socialEvents,
  culturalEvents,
  onOpenApp,
  onOpenPublicService,
  onOpenEmergency,
  onOpenOSGuide,
  isSpeaking,
  onSpeakDailySummary,
  onStopSpeech,
  pwaInstallable,
  pwaInstalled,
  isIOS,
  onInstallPWA,
}) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  const hour = now.getHours();
  const greeting =
    hour < 12 ? 'Buenos días' : hour < 20 ? 'Buenas tardes' : 'Buenas noches';

  const timeFormatted = now.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  });
  const dateFormatted = now.toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  const capitalizedDate =
    dateFormatted.charAt(0).toUpperCase() + dateFormatted.slice(1);

  const pendingMeds = medications.filter((m) => !m.takenToday).length;
  const unreadMessages = messages.filter((m) => !m.read).length;
  const joinedEvents = socialEvents.filter((e) => e.joined).length;
  const fairsCount = culturalEvents.filter((e) => e.category === 'Feria').length;
  const concertsCount = culturalEvents.filter(
    (e) => e.category === 'Recital'
  ).length;
  const goingCulturalCount = culturalEvents.filter((e) => e.going).length;

  const secondaryApps: Array<{
    key: string;
    title: string;
    subtitle: string;
    meta: string;
    icon: React.ReactNode;
    iconBg: string;
    onClick: () => void;
    highlightBorder?: boolean;
  }> = [
    {
      key: 'messages',
      title: 'Mensajes y Notas',
      subtitle: 'Lee tus mensajes grandes o dicta una nota personal',
      meta:
        unreadMessages > 0
          ? `${unreadMessages} mensaje${unreadMessages > 1 ? 's' : ''} sin leer`
          : 'Todo leído por hoy',
      icon: <MessageSquareText className="h-8 w-8" />,
      iconBg: 'bg-teal-700 text-white dark:bg-teal-600',
      onClick: () => onOpenApp('messages'),
    },
    {
      key: 'medications',
      title: 'Medicamentos',
      subtitle: 'Revisa tus pastillas del día y marca cuando las tomes',
      meta:
        pendingMeds > 0
          ? `${pendingMeds} pendiente${pendingMeds > 1 ? 's' : ''} hoy`
          : 'Todas tomadas hoy',
      icon: <Pill className="h-8 w-8" />,
      iconBg: 'bg-emerald-700 text-white dark:bg-emerald-600',
      onClick: () => onOpenApp('medications'),
    },
    {
      key: 'photos',
      title: 'Fotos de Familia',
      subtitle: 'Álbum en grande con escudo contra borrado accidental',
      meta: 'Protegido · Con Papelera Segura',
      icon: <ImageIcon className="h-8 w-8" />,
      iconBg: 'bg-amber-700 text-white dark:bg-amber-600',
      onClick: () => onOpenApp('photos'),
    },
    {
      key: 'radio',
      title: 'Radio y Lectura',
      subtitle: 'Música tranquila y artículos claros para leer o escuchar',
      meta: 'Sin publicidad ni ventanas',
      icon: <Radio className="h-8 w-8" />,
      iconBg: 'bg-indigo-700 text-white dark:bg-indigo-600',
      onClick: () => onOpenApp('radio'),
    },
    {
      key: 'tools',
      title: 'Herramientas Útiles',
      subtitle: 'Calculadora grande, lupa de texto, calendario y linterna',
      meta: 'Calculadora · Lupa · Calendario',
      icon: <Calculator className="h-8 w-8" />,
      iconBg: 'bg-slate-700 text-white dark:bg-slate-600',
      onClick: () => onOpenApp('tools'),
    },
    {
      key: 'emergency',
      title: 'Emergencia y Salud',
      subtitle: 'Llamada segura con confirmación y ficha médica rápida',
      meta: 'Alergias · Grupo sanguíneo · 107',
      icon: <AlertTriangle className="h-8 w-8" />,
      iconBg: 'bg-red-700 text-white',
      onClick: onOpenEmergency,
      highlightBorder: true,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Greeting & Daily Summary Banner */}
      <section className="mb-7 rounded-3xl border border-stone-300 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <p className="text-base sm:text-lg font-medium text-slate-600 dark:text-slate-300">
              <span className="tabular-nums font-bold text-slate-900 dark:text-white md:hidden">
                {timeFormatted} ·{' '}
              </span>
              {capitalizedDate}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white text-balance">
              {greeting}, {settings.userName || 'amigo'}
            </h1>
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 max-w-2xl">
              {pendingMeds > 0
                ? `${pendingMeds} medicamento${pendingMeds > 1 ? 's' : ''} pendiente${pendingMeds > 1 ? 's' : ''} hoy`
                : 'Todos tus medicamentos de hoy tomados'}
              <span aria-hidden="true"> · </span>
              {joinedEvents + goingCulturalCount > 0
                ? `${joinedEvents + goingCulturalCount} salidas confirmadas`
                : 'Explora actividades y cultura en San Lorenzo'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {isSpeechSupported() && (
              <button
                type="button"
                onClick={isSpeaking ? onStopSpeech : onSpeakDailySummary}
                className={`inline-flex min-h-[56px] items-center gap-3 rounded-2xl px-5 py-3.5 text-base sm:text-lg font-bold transition-colors whitespace-nowrap ${
                  isSpeaking
                    ? 'bg-red-700 text-white hover:bg-red-800'
                    : 'bg-blue-800 text-white hover:bg-blue-900 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300'
                }`}
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="h-6 w-6 shrink-0" />
                    <span>Detener Voz</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-6 w-6 shrink-0" />
                    <span>Escuchar Resumen del Día</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onInstallPWA}
              className={`inline-flex min-h-[56px] items-center gap-2.5 rounded-2xl px-5 py-3.5 text-base sm:text-lg font-bold transition-colors whitespace-nowrap ${
                pwaInstalled
                  ? 'border-2 border-emerald-700 bg-emerald-50 text-emerald-950 hover:bg-emerald-100 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-200'
                  : 'bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500'
              }`}
            >
              <Download className="h-6 w-6 shrink-0" />
              <span>
                {pwaInstalled
                  ? 'Instalada · Copia Sin Conexión'
                  : 'Descargar e Instalar en Teléfono'}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Primary Row: Familia & Vida Social */}
      <section aria-label="Conexión familiar y vida social" className="mb-5">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <button
            type="button"
            onClick={() => onOpenApp('contacts')}
            className="group flex min-h-[175px] flex-col justify-between rounded-3xl border-2 border-blue-800/30 bg-white p-6 text-left transition-all hover:border-blue-800 hover:shadow-md active:scale-[0.99] dark:border-slate-700 dark:bg-slate-900 dark:hover:border-amber-400"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-800 text-white dark:bg-blue-600">
                <Phone className="h-9 w-9" />
              </div>
              <span className="text-base font-bold text-blue-900 underline-offset-4 group-hover:underline dark:text-amber-300 whitespace-nowrap">
                Abrir
              </span>
            </div>

            <div className="mt-5 space-y-1">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Llamar a Familia
              </h2>
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300">
                Toca una foto para llamar por teléfono o WhatsApp
              </p>
              <p className="pt-1 text-sm font-semibold text-slate-600 dark:text-slate-400">
                Contactos rápidos y seguros
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenApp('social')}
            className="group flex min-h-[175px] flex-col justify-between rounded-3xl border-2 border-rose-800/30 bg-white p-6 text-left transition-all hover:border-rose-800 hover:shadow-md active:scale-[0.99] dark:border-slate-700 dark:bg-slate-900 dark:hover:border-amber-400"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-rose-800 text-white dark:bg-rose-600">
                <HeartHandshake className="h-9 w-9" />
              </div>
              <span className="text-base font-bold text-rose-900 underline-offset-4 group-hover:underline dark:text-amber-300 whitespace-nowrap">
                Abrir
              </span>
            </div>

            <div className="mt-5 space-y-1">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Vida Social y Amigos
              </h2>
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300">
                Muro de saludos con familia y encuentros del barrio
              </p>
              <p className="pt-1 text-sm font-semibold text-slate-600 dark:text-slate-400">
                <span className="tabular-nums">{socialPosts.length}</span>{' '}
                publicaciones recientes <span aria-hidden="true">·</span>{' '}
                <span className="tabular-nums">{socialEvents.length}</span>{' '}
                actividades cercanas
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Featured City Cultural Agenda: Municipalidad de San Lorenzo, Santa Fe */}
      <section aria-label="Agenda Cultural de San Lorenzo" className="mb-5">
        <button
          type="button"
          onClick={() => onOpenApp('agenda')}
          className="group flex w-full flex-col justify-between gap-5 rounded-3xl border-2 border-amber-700/40 bg-white p-6 text-left transition-all hover:border-amber-700 hover:shadow-md active:scale-[0.99] md:flex-row md:items-center dark:border-slate-700 dark:bg-slate-900 dark:hover:border-amber-400"
        >
          <div className="flex items-start gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-amber-700 text-white dark:bg-amber-500 dark:text-slate-950">
              <Landmark className="h-9 w-9" />
            </div>
            <div className="space-y-1">
              <p className="text-sm sm:text-base font-bold text-amber-800 dark:text-amber-300">
                Municipalidad de San Lorenzo · Santa Fe, Argentina
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Agenda Cultural: Ferias y Recitales
              </h2>
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300">
                Paseo del Pino, Parador Turístico, Teatro Aldo Braga y Campo de
                la Gloria ·{' '}
                <span className="font-semibold">
                  {fairsCount} ferias · {concertsCount} recitales
                </span>
              </p>
            </div>
          </div>

          <span className="inline-flex min-h-[54px] items-center justify-center rounded-2xl bg-amber-700 px-6 text-lg font-bold text-white group-hover:bg-amber-800 dark:bg-amber-400 dark:text-slate-950 shrink-0 whitespace-nowrap">
            Ver Agenda Cultural
          </span>
        </button>
      </section>

      {/* PAMI, ANSES y Mi Argentina */}
      <section aria-label="PAMI, ANSES y Mi Argentina" className="mb-5">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <button
            type="button"
            onClick={() => onOpenPublicService('pami')}
            className="group flex min-h-[160px] flex-col justify-between rounded-3xl border-2 border-blue-800/30 bg-white p-6 text-left transition-all hover:border-blue-800 hover:shadow-md active:scale-[0.99] dark:border-slate-700 dark:bg-slate-900 dark:hover:border-amber-400"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-800 text-white">
                <HeartPulse className="h-8 w-8" />
              </div>
              <span className="text-base font-bold text-blue-900 underline-offset-4 group-hover:underline dark:text-amber-300 whitespace-nowrap">
                Abrir
              </span>
            </div>
            <div className="mt-4">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                PAMI
              </h2>
              <p className="mt-1 text-base text-slate-700 dark:text-slate-300">
                Médico, recetas, 138 y sede Bv. Urquiza 556
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenPublicService('anses')}
            className="group flex min-h-[160px] flex-col justify-between rounded-3xl border-2 border-teal-700/30 bg-white p-6 text-left transition-all hover:border-teal-700 hover:shadow-md active:scale-[0.99] dark:border-slate-700 dark:bg-slate-900 dark:hover:border-amber-400"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal-700 text-white">
                <Building2 className="h-8 w-8" />
              </div>
              <span className="text-base font-bold text-teal-900 underline-offset-4 group-hover:underline dark:text-amber-300 whitespace-nowrap">
                Abrir
              </span>
            </div>
            <div className="mt-4">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                ANSES
              </h2>
              <p className="mt-1 text-base text-slate-700 dark:text-slate-300">
                Fechas de cobro, recibos y línea gratuita 130
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenPublicService('miargentina')}
            className="group flex min-h-[160px] flex-col justify-between rounded-3xl border-2 border-sky-700/30 bg-white p-6 text-left transition-all hover:border-sky-700 hover:shadow-md active:scale-[0.99] dark:border-slate-700 dark:bg-slate-900 dark:hover:border-amber-400"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-700 text-white">
                <IdCard className="h-8 w-8" />
              </div>
              <span className="text-base font-bold text-sky-900 underline-offset-4 group-hover:underline dark:text-amber-300 whitespace-nowrap">
                Abrir
              </span>
            </div>
            <div className="mt-4">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Mi Argentina
              </h2>
              <p className="mt-1 text-base text-slate-700 dark:text-slate-300">
                DNI digital, credenciales, vacunas y turnos
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Secondary Grid: 6 Balanced Daily OS Applications */}
      <section aria-label="Aplicaciones diarias">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {secondaryApps.map((app) => (
            <button
              key={app.key}
              type="button"
              onClick={app.onClick}
              className={`group flex min-h-[170px] flex-col justify-between rounded-3xl border bg-white p-6 text-left transition-all hover:shadow-md active:scale-[0.99] dark:bg-slate-900 ${
                app.highlightBorder
                  ? 'border-red-700/60 hover:border-red-700 dark:border-red-500/60 dark:hover:border-red-400'
                  : 'border-stone-300 hover:border-blue-800 dark:border-slate-800 dark:hover:border-amber-400'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${app.iconBg}`}
                >
                  {app.icon}
                </div>
                <span className="text-sm sm:text-base font-semibold text-blue-900 underline-offset-4 group-hover:underline dark:text-amber-300 whitespace-nowrap">
                  Abrir
                </span>
              </div>

              <div className="mt-4 space-y-1">
                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {app.title}
                </h2>
                <p className="text-base text-slate-700 dark:text-slate-300 leading-snug">
                  {app.subtitle}
                </p>
                <p className="pt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {app.key === 'photos' && (
                    <ShieldCheck className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                  )}
                  <span>{app.meta}</span>
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Calm OS Guide Bar */}
      <section className="mt-6">
        <button
          type="button"
          onClick={onOpenOSGuide}
          className="flex min-h-[72px] w-full items-center justify-between gap-4 rounded-2xl border border-stone-300 bg-white px-6 py-4 text-left hover:border-slate-500 hover:bg-stone-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-600 dark:hover:bg-slate-800/80 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-white dark:bg-slate-700">
              <Laptop className="h-7 w-7" />
            </div>
            <div>
              <span className="block font-display text-xl font-bold text-slate-900 dark:text-white">
                Cómo dejar Tecno Social como Sistema Operativo Principal
              </span>
              <span className="block text-sm sm:text-base text-slate-700 dark:text-slate-300">
                Instrucciones fáciles para tablet, teléfono o computadora
              </span>
            </div>
          </div>
          <span className="hidden sm:inline text-base font-bold text-blue-900 dark:text-amber-300 whitespace-nowrap">
            Ver guía
          </span>
        </button>
      </section>
    </div>
  );
};
