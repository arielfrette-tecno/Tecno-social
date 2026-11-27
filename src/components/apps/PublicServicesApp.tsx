import React, { useState } from 'react';
import {
  Building2,
  Check,
  Edit3,
  ExternalLink,
  FileText,
  HeartPulse,
  IdCard,
  MapPin,
  Phone,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import { PublicServiceTab, SeniorProceduresInfo } from '../../types';

interface PublicServicesAppProps {
  activeTab: PublicServiceTab;
  onChangeTab: (tab: PublicServiceTab) => void;
  info: SeniorProceduresInfo;
  onUpdateInfo: (next: SeniorProceduresInfo) => void;
  onSpeak: (text: string) => void;
  voiceEnabled: boolean;
}

export const PublicServicesApp: React.FC<PublicServicesAppProps> = ({
  activeTab,
  onChangeTab,
  info,
  onUpdateInfo,
  onSpeak,
  voiceEnabled,
}) => {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<SeniorProceduresInfo>(info);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateInfo(draft);
    setEditing(false);
  };

  const tabs: Array<{
    id: PublicServiceTab;
    label: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'pami',
      label: 'PAMI',
      icon: <HeartPulse className="h-6 w-6 shrink-0" />,
    },
    {
      id: 'anses',
      label: 'ANSES',
      icon: <Building2 className="h-6 w-6 shrink-0" />,
    },
    {
      id: 'miargentina',
      label: 'Mi Argentina',
      icon: <IdCard className="h-6 w-6 shrink-0" />,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      {/* Segmented Switcher for PAMI / ANSES / Mi Argentina */}
      <div
        role="tablist"
        aria-label="Seleccionar organismo oficial"
        className="grid grid-cols-3 gap-2 rounded-2xl bg-stone-200/80 p-1.5 dark:bg-slate-800"
      >
        {tabs.map((t) => {
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setEditing(false);
                onChangeTab(t.id);
              }}
              className={`flex min-h-[56px] items-center justify-center gap-2 rounded-xl px-3 text-base sm:text-xl font-bold transition-colors whitespace-nowrap ${
                active
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-amber-300'
                  : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* PAMI TAB */}
      {activeTab === 'pami' && (
        <div className="space-y-6">
          <section className="rounded-3xl border border-stone-300 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-base font-bold text-blue-800 dark:text-amber-300">
                  Obra Social · Jubilados y Pensionados
                </p>
                <h2 className="mt-1 font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                  PAMI · Atención y Turnos
                </h2>
                <p className="mt-2 text-lg text-slate-700 dark:text-slate-300">
                  Llama gratis las 24 horas o entra al sitio oficial para ver tu
                  credencial, recetas electrónicas y cartilla médica.
                </p>
              </div>
              {voiceEnabled && (
                <button
                  type="button"
                  onClick={() =>
                    onSpeak(
                      `PAMI. Teléfono gratuito 138 o 0800 222 7264. En San Lorenzo la oficina está en Boulevard Urquiza 556. Tu médico de cabecera guardado es ${info.pamiDoctorName}.`
                    )
                  }
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl border border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white shrink-0"
                >
                  <Volume2 className="h-5 w-5" />
                  <span>Escuchar</span>
                </button>
              )}
            </div>

            {/* Direct Phone & Web Buttons */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href="tel:138"
                className="flex min-h-[64px] items-center justify-center gap-3 rounded-2xl bg-blue-800 px-6 text-xl font-bold text-white hover:bg-blue-900"
              >
                <Phone className="h-6 w-6 shrink-0" />
                <span>Llamar a PAMI · 138</span>
              </a>

              <a
                href="tel:08002227264"
                className="flex min-h-[64px] items-center justify-center gap-3 rounded-2xl border-2 border-blue-800 bg-blue-50 px-6 text-lg font-bold text-blue-950 hover:bg-blue-100 dark:border-amber-400 dark:bg-slate-800 dark:text-amber-300"
              >
                <Phone className="h-6 w-6 shrink-0" />
                <span>0800-222-7264 (Gratis)</span>
              </a>

              <a
                href="https://www.pami.org.ar"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[60px] items-center justify-center gap-2.5 rounded-2xl bg-slate-900 px-6 text-lg font-bold text-white hover:bg-slate-800 dark:bg-amber-400 dark:text-slate-950"
              >
                <span>Abrir Web Oficial PAMI</span>
                <ExternalLink className="h-5 w-5 shrink-0" />
              </a>

              <a
                href="https://www.pami.org.ar/tramites"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[60px] items-center justify-center gap-2.5 rounded-2xl border border-stone-300 bg-stone-50 px-6 text-lg font-bold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <FileText className="h-5 w-5 shrink-0" />
                <span>Trámites y Recetas PAMI</span>
                <ExternalLink className="h-5 w-5 shrink-0" />
              </a>
            </div>

            {/* San Lorenzo Local Office */}
            <div className="mt-6 rounded-2xl border border-stone-300 bg-stone-50 p-5 dark:border-slate-700 dark:bg-slate-950">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-6 w-6 text-blue-800 dark:text-amber-400 shrink-0" />
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Agencia PAMI en San Lorenzo (Santa Fe)
                  </h3>
                  <p className="mt-1 text-lg font-semibold text-slate-800 dark:text-slate-200">
                    Boulevard Urquiza 556, San Lorenzo, Santa Fe
                  </p>
                  <p className="mt-1 text-base text-slate-600 dark:text-slate-300">
                    Atención presencial para trámites, credenciales y consultas
                    de afiliados.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Personal PAMI Card */}
          <section className="rounded-3xl border border-stone-300 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Mis datos útiles de PAMI (guardados aquí)
              </h3>
              <button
                type="button"
                onClick={() => {
                  setDraft(info);
                  setEditing((prev) => !prev);
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <Edit3 className="h-5 w-5" />
                <span>{editing ? 'Cancelar' : 'Editar datos'}</span>
              </button>
            </div>

            {!editing ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 text-lg">
                <div className="rounded-2xl bg-stone-50 p-4 dark:bg-slate-950">
                  <span className="block text-sm font-semibold text-slate-600 dark:text-slate-400">
                    N° de Afiliado PAMI
                  </span>
                  <span className="mt-1 block font-bold tabular-nums text-slate-900 dark:text-white">
                    {info.pamiAffiliateNumber || 'Sin cargar'}
                  </span>
                </div>
                <div className="rounded-2xl bg-stone-50 p-4 dark:bg-slate-950">
                  <span className="block text-sm font-semibold text-slate-600 dark:text-slate-400">
                    Médico de Cabecera
                  </span>
                  <span className="mt-1 block font-bold text-slate-900 dark:text-white">
                    {info.pamiDoctorName}
                  </span>
                </div>
                <div className="rounded-2xl bg-stone-50 p-4 dark:bg-slate-950">
                  <span className="block text-sm font-semibold text-slate-600 dark:text-slate-400">
                    Teléfono del Consultorio
                  </span>
                  <a
                    href={`tel:${info.pamiDoctorPhone.replace(/[^+\d]/g, '')}`}
                    className="mt-1 inline-block font-bold tabular-nums text-blue-800 underline dark:text-amber-300"
                  >
                    {info.pamiDoctorPhone}
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                      N° de Afiliado
                    </label>
                    <input
                      type="text"
                      value={draft.pamiAffiliateNumber}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          pamiAffiliateNumber: e.target.value,
                        })
                      }
                      className="min-h-[48px] w-full rounded-xl border-2 border-stone-300 bg-white px-3 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                      Médico de cabecera
                    </label>
                    <input
                      type="text"
                      value={draft.pamiDoctorName}
                      onChange={(e) =>
                        setDraft({ ...draft, pamiDoctorName: e.target.value })
                      }
                      className="min-h-[48px] w-full rounded-xl border-2 border-stone-300 bg-white px-3 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                      Teléfono consultorio
                    </label>
                    <input
                      type="text"
                      value={draft.pamiDoctorPhone}
                      onChange={(e) =>
                        setDraft({ ...draft, pamiDoctorPhone: e.target.value })
                      }
                      className="min-h-[48px] w-full rounded-xl border-2 border-stone-300 bg-white px-3 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-emerald-700 px-6 text-lg font-bold text-white hover:bg-emerald-800"
                >
                  <Check className="h-5 w-5" />
                  <span>Guardar Datos</span>
                </button>
              </form>
            )}
          </section>
        </div>
      )}

      {/* ANSES TAB */}
      {activeTab === 'anses' && (
        <div className="space-y-6">
          <section className="rounded-3xl border border-stone-300 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-base font-bold text-teal-800 dark:text-amber-300">
                  Seguridad Social · Jubilaciones y Pensiones
                </p>
                <h2 className="mt-1 font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                  ANSES · Cobros y Consultas
                </h2>
                <p className="mt-2 text-lg text-slate-700 dark:text-slate-300">
                  Consulta cuándo cobras, descarga tu recibo de haberes o llama
                  gratis al 130.
                </p>
              </div>
              {voiceEnabled && (
                <button
                  type="button"
                  onClick={() =>
                    onSpeak(
                      `ANSES. Teléfono gratuito 130 de lunes a viernes de 8 a 20 horas. En San Lorenzo, el punto de atención funciona en Rosario y Saavedra, Barrio San Martín. Tu banco guardado es ${info.ansesBank}.`
                    )
                  }
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl border border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white shrink-0"
                >
                  <Volume2 className="h-5 w-5" />
                  <span>Escuchar</span>
                </button>
              )}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href="tel:130"
                className="flex min-h-[64px] items-center justify-center gap-3 rounded-2xl bg-teal-700 px-6 text-xl font-bold text-white hover:bg-teal-800"
              >
                <Phone className="h-6 w-6 shrink-0" />
                <span>Llamar a ANSES · 130</span>
              </a>

              <a
                href="https://www.anses.gob.ar/consultas/fecha-de-cobro"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[64px] items-center justify-center gap-2.5 rounded-2xl border-2 border-teal-700 bg-teal-50 px-6 text-lg font-bold text-teal-950 hover:bg-teal-100 dark:border-amber-400 dark:bg-slate-800 dark:text-amber-300"
              >
                <span>Ver Fecha de Cobro</span>
                <ExternalLink className="h-5 w-5 shrink-0" />
              </a>

              <a
                href="https://www.anses.gob.ar"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[60px] items-center justify-center gap-2.5 rounded-2xl bg-slate-900 px-6 text-lg font-bold text-white hover:bg-slate-800 dark:bg-amber-400 dark:text-slate-950"
              >
                <span>Abrir Web Oficial ANSES</span>
                <ExternalLink className="h-5 w-5 shrink-0" />
              </a>

              <a
                href="https://www.anses.gob.ar/informacion/mi-anses"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[60px] items-center justify-center gap-2.5 rounded-2xl border border-stone-300 bg-stone-50 px-6 text-lg font-bold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <span>Entrar a Mi ANSES</span>
                <ExternalLink className="h-5 w-5 shrink-0" />
              </a>
            </div>

            {/* San Lorenzo ANSES Point */}
            <div className="mt-6 rounded-2xl border border-stone-300 bg-stone-50 p-5 dark:border-slate-700 dark:bg-slate-950">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-6 w-6 text-teal-700 dark:text-amber-400 shrink-0" />
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Punto de Atención ANSES en San Lorenzo
                  </h3>
                  <p className="mt-1 text-lg font-semibold text-slate-800 dark:text-slate-200">
                    Rosario y Saavedra · Barrio San Martín (Oficina de Empleo
                    Municipal)
                  </p>
                  <p className="mt-1 text-base text-slate-600 dark:text-slate-300">
                    Para trámites generales en la ciudad (por orden de llegada en
                    días de atención) o turnos web en anses.gob.ar.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Personal Payment Reminder Card */}
          <section className="rounded-3xl border border-stone-300 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Mi recordatorio de cobro y banco
              </h3>
              <button
                type="button"
                onClick={() => {
                  setDraft(info);
                  setEditing((prev) => !prev);
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <Edit3 className="h-5 w-5" />
                <span>{editing ? 'Cancelar' : 'Editar'}</span>
              </button>
            </div>

            {!editing ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-lg">
                <div className="rounded-2xl bg-stone-50 p-4 dark:bg-slate-950">
                  <span className="block text-sm font-semibold text-slate-600 dark:text-slate-400">
                    Banco y Sucursal de Cobro
                  </span>
                  <span className="mt-1 block font-bold text-slate-900 dark:text-white">
                    {info.ansesBank}
                  </span>
                </div>
                <div className="rounded-2xl bg-stone-50 p-4 dark:bg-slate-950">
                  <span className="block text-sm font-semibold text-slate-600 dark:text-slate-400">
                    Nota de Fecha de Cobro
                  </span>
                  <span className="mt-1 block font-bold text-slate-900 dark:text-white">
                    {info.ansesPayDateNote}
                  </span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                      Banco y sucursal
                    </label>
                    <input
                      type="text"
                      value={draft.ansesBank}
                      onChange={(e) =>
                        setDraft({ ...draft, ansesBank: e.target.value })
                      }
                      className="min-h-[48px] w-full rounded-xl border-2 border-stone-300 bg-white px-3 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                      Nota sobre día de cobro
                    </label>
                    <input
                      type="text"
                      value={draft.ansesPayDateNote}
                      onChange={(e) =>
                        setDraft({ ...draft, ansesPayDateNote: e.target.value })
                      }
                      className="min-h-[48px] w-full rounded-xl border-2 border-stone-300 bg-white px-3 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-emerald-700 px-6 text-lg font-bold text-white hover:bg-emerald-800"
                >
                  <Check className="h-5 w-5" />
                  <span>Guardar Datos</span>
                </button>
              </form>
            )}
          </section>
        </div>
      )}

      {/* MI ARGENTINA TAB */}
      {activeTab === 'miargentina' && (
        <div className="space-y-6">
          <section className="rounded-3xl border border-stone-300 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-base font-bold text-sky-800 dark:text-amber-300">
                  Perfil Digital del Ciudadano · Gobierno Nacional
                </p>
                <h2 className="mt-1 font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                  Mi Argentina · Documentos y Credenciales
                </h2>
                <p className="mt-2 text-lg text-slate-700 dark:text-slate-300">
                  Accede de forma oficial y segura a tu DNI digital, credencial
                  de PAMI, carnet de vacunación y constancia de CUIL.
                </p>
              </div>

              {voiceEnabled && (
                <button
                  type="button"
                  onClick={() =>
                    onSpeak(
                      `Mi Argentina. Sirve para ver tu DNI digital, tu credencial de PAMI y tus vacunas. Pulsa el botón Abrir Mi Argentina Oficial para ingresar con tu número de CUIL ${info.miArgentinaCuil}.`
                    )
                  }
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl border border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white shrink-0"
                >
                  <Volume2 className="h-5 w-5" />
                  <span>Escuchar</span>
                </button>
              )}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href="https://mi.argentina.gob.ar"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[64px] items-center justify-center gap-3 rounded-2xl bg-sky-700 px-6 text-xl font-bold text-white hover:bg-sky-800"
              >
                <span>Abrir Mi Argentina Oficial</span>
                <ExternalLink className="h-6 w-6 shrink-0" />
              </a>

              <a
                href="https://www.argentina.gob.ar/miargentina"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[64px] items-center justify-center gap-2.5 rounded-2xl border-2 border-sky-700 bg-sky-50 px-6 text-lg font-bold text-sky-950 hover:bg-sky-100 dark:border-amber-400 dark:bg-slate-800 dark:text-amber-300"
              >
                <span>Ayuda y Preguntas Frecuentes</span>
                <ExternalLink className="h-5 w-5 shrink-0" />
              </a>
            </div>

            {/* Security Explanation for Seniors */}
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-700/40 bg-emerald-50/50 p-5 dark:border-emerald-700 dark:bg-emerald-950/30">
              <ShieldCheck className="mt-0.5 h-7 w-7 text-emerald-700 dark:text-emerald-400 shrink-0" />
              <div className="text-base sm:text-lg text-slate-800 dark:text-slate-200">
                <p className="font-bold">
                  Por tu seguridad, tu contraseña nunca se guarda aquí
                </p>
                <p className="mt-1">
                  Al pulsar el botón azul se abre la página oficial{' '}
                  <strong>mi.argentina.gob.ar</strong> en una ventana segura.
                  Solo allí ingresas tu CUIL y contraseña personal.
                </p>
              </div>
            </div>
          </section>

          {/* Simple CUIL reminder + Easy Step-by-step */}
          <section className="rounded-3xl border border-stone-300 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="block text-sm font-semibold text-slate-600 dark:text-slate-400">
                  Mi número de CUIL para tener a mano
                </span>
                <span className="font-display text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
                  {info.miArgentinaCuil}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDraft(info);
                  setEditing((prev) => !prev);
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <Edit3 className="h-5 w-5" />
                <span>{editing ? 'Cancelar' : 'Cambiar CUIL'}</span>
              </button>
            </div>

            {editing && (
              <form onSubmit={handleSave} className="flex flex-wrap gap-3">
                <input
                  type="text"
                  value={draft.miArgentinaCuil}
                  onChange={(e) =>
                    setDraft({ ...draft, miArgentinaCuil: e.target.value })
                  }
                  placeholder="Ej. 27-12345678-9"
                  className="min-h-[48px] flex-1 rounded-xl border-2 border-stone-300 bg-white px-4 text-lg tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-emerald-700 px-5 text-base font-bold text-white"
                >
                  <Check className="h-5 w-5" />
                  <span>Guardar</span>
                </button>
              </form>
            )}

            <div className="border-t border-stone-200 pt-5 dark:border-slate-800">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
                ¿Qué puedes ver dentro de Mi Argentina?
              </h3>
              <ul className="space-y-2.5 text-lg text-slate-700 dark:text-slate-200">
                <li>
                  1. Tu <strong>DNI Digital</strong> y credencial de obra social
                  o PAMI.
                </li>
                <li>
                  2. Tus <strong>vacunas aplicadas</strong> y certificados
                  médicos.
                </li>
                <li>
                  3. Tu <strong>fecha y lugar de cobro</strong> vinculado con
                  ANSES.
                </li>
                <li>
                  4. Tus <strong>turnos pendientes</strong> en oficinas
                  públicas.
                </li>
              </ul>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
