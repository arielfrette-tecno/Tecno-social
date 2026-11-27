import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  HardDriveDownload,
  Smartphone,
  Volume2,
  WifiOff,
  X,
} from 'lucide-react';

interface InstallPhoneModalProps {
  onClose: () => void;
  isInstallable: boolean;
  isInstalled: boolean;
  isIOS: boolean;
  onTriggerNativeInstall: () => Promise<boolean>;
  onDownloadBackup: () => void;
  onSpeak: (text: string) => void;
  voiceEnabled: boolean;
}

const OFFLINE_CACHE_NAME = 'tecno-social-offline-v1';
const CRITICAL_URLS = [
  '/',
  '/icon.svg',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/apple-touch-icon.png',
  '/src/assets/images/family_portrait_dinner_1795727643640.jpg',
  '/src/assets/images/grandchild_garden_1795727644124.jpg',
  '/src/assets/images/avatar_daughter_1795727643653.jpg',
  '/src/assets/images/avatar_son_1795727644472.jpg',
];

export const InstallPhoneModal: React.FC<InstallPhoneModalProps> = ({
  onClose,
  isInstallable,
  isInstalled,
  isIOS,
  onTriggerNativeInstall,
  onDownloadBackup,
  onSpeak,
  voiceEnabled,
}) => {
  const [cacheState, setCacheState] = useState<
    'idle' | 'saving' | 'ready' | 'error'
  >('idle');
  const [swActive, setSwActive] = useState(false);
  const [installDone, setInstallDone] = useState(isInstalled);

  useEffect(() => {
    let mounted = true;
    async function checkOfflineReady() {
      try {
        if ('serviceWorker' in navigator) {
          const reg = await navigator.serviceWorker.getRegistration();
          if (mounted && reg?.active) {
            setSwActive(true);
          }
        }
        if ('caches' in window) {
          const hasCache = await caches.has(OFFLINE_CACHE_NAME);
          if (mounted && hasCache) {
            setCacheState('ready');
          }
        }
      } catch {
        // Ignore storage inspection issues
      }
    }
    checkOfflineReady();
    return () => {
      mounted = false;
    };
  }, []);

  const handleSaveOfflineCopy = async () => {
    setCacheState('saving');
    try {
      if ('caches' in window) {
        const cache = await caches.open(OFFLINE_CACHE_NAME);
        await Promise.allSettled(
          CRITICAL_URLS.map(async (url) => {
            const response = await fetch(url, { cache: 'reload' });
            if (response.ok) {
              await cache.put(url, response);
            }
          })
        );
      }
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg?.active) setSwActive(true);
      }
      setCacheState('ready');
    } catch {
      setCacheState('error');
    }
  };

  const handleInstallNow = async () => {
    const accepted = await onTriggerNativeInstall();
    if (accepted) {
      setInstallDone(true);
      await handleSaveOfflineCopy();
    }
  };

  const spokenGuide =
    'Para descargar Tecno Social en tu teléfono y usarla sin internet: primero toca el botón Guardar copia para usar sin internet. Después, si estás en Android toca Instalar aplicación o los tres puntos arriba a la derecha en Chrome y elige Instalar aplicación. Si estás en iPhone, toca Compartir y luego Agregar a pantalla de inicio.';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-phone-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-stone-300 bg-white p-6 sm:p-8 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <Smartphone className="h-8 w-8 text-blue-800 dark:text-amber-400 shrink-0" />
            <h2
              id="install-phone-title"
              className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white"
            >
              Descargar e Instalar en tu Teléfono
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-stone-300 text-slate-700 hover:bg-stone-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label="Cerrar"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-lg text-slate-700 dark:text-slate-200">
              Guarda Tecno Social en la memoria del teléfono para que abra
              rápido incluso con señal débil o sin conexión.
            </p>
            {voiceEnabled && (
              <button
                type="button"
                onClick={() => onSpeak(spokenGuide)}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <Volume2 className="h-5 w-5" />
                <span>Escuchar pasos</span>
              </button>
            )}
          </div>

          {/* Step 1: Offline Cache Download */}
          <div className="rounded-2xl border-2 border-emerald-700/40 bg-emerald-50/50 p-5 dark:border-emerald-700 dark:bg-emerald-950/30">
            <div className="flex items-start gap-3">
              <WifiOff className="mt-1 h-7 w-7 text-emerald-700 dark:text-emerald-400 shrink-0" />
              <div className="flex-1">
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Paso 1: Guardar copia en el teléfono (modo sin señal)
                </h3>
                <p className="mt-1 text-base text-slate-700 dark:text-slate-300">
                  Descarga las pantallas, botones, fotos familiares y herramientas
                  dentro de la memoria del teléfono.
                  {swActive && ' El motor sin conexión ya está activo.'}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleSaveOfflineCopy}
                    disabled={cacheState === 'saving'}
                    className={`inline-flex min-h-[56px] items-center gap-2.5 rounded-2xl px-6 text-lg font-bold transition-colors ${
                      cacheState === 'ready'
                        ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                        : 'bg-blue-800 text-white hover:bg-blue-900 dark:bg-amber-400 dark:text-slate-950'
                    }`}
                  >
                    {cacheState === 'ready' ? (
                      <>
                        <CheckCircle2 className="h-6 w-6 shrink-0" />
                        <span>Copia Sin Conexión Guardada</span>
                      </>
                    ) : (
                      <>
                        <HardDriveDownload className="h-6 w-6 shrink-0" />
                        <span>
                          {cacheState === 'saving'
                            ? 'Descargando copia...'
                            : 'Descargar Copia Sin Conexión'}
                        </span>
                      </>
                    )}
                  </button>
                </div>

                {cacheState === 'error' && (
                  <p className="mt-2 text-base font-semibold text-red-700 dark:text-red-300">
                    La conexión se cortó durante la descarga. Inténtalo de nuevo
                    cuando tengas un momento de señal.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Step 2: Install on Phone Home Screen */}
          <div className="rounded-2xl border border-stone-300 bg-stone-50 p-5 dark:border-slate-700 dark:bg-slate-950 space-y-4">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Paso 2: Instalar icono en la pantalla principal
            </h3>

            {installDone ? (
              <div className="flex items-center gap-3 rounded-xl border border-emerald-700 bg-emerald-100 p-4 text-lg font-bold text-emerald-950 dark:bg-emerald-950 dark:text-emerald-200">
                <CheckCircle2 className="h-6 w-6 shrink-0" />
                <span>
                  ¡Tecno Social ya está instalada en este dispositivo!
                </span>
              </div>
            ) : isInstallable ? (
              <button
                type="button"
                onClick={handleInstallNow}
                className="flex min-h-[60px] w-full items-center justify-center gap-3 rounded-2xl bg-blue-800 px-6 text-xl font-bold text-white hover:bg-blue-900 dark:bg-amber-400 dark:text-slate-950"
              >
                <Download className="h-6 w-6 shrink-0" />
                <span>Instalar Aplicación Ahora</span>
              </button>
            ) : null}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  En Android (Chrome o Samsung)
                </h4>
                <ol className="mt-2 space-y-1.5 text-base text-slate-700 dark:text-slate-300">
                  <li>
                    1. Toca los <strong>3 puntitos (⋮)</strong> arriba a la
                    derecha del navegador.
                  </li>
                  <li>
                    2. Elige <strong>“Instalar aplicación”</strong> o{' '}
                    <strong>“Agregar a pantalla principal”</strong>.
                  </li>
                  <li>
                    3. Confirma en <strong>Instalar</strong> y aparecerá el
                    icono azul <strong>TS</strong>.
                  </li>
                </ol>
              </div>

              <div
                className={`rounded-xl border p-4 ${
                  isIOS
                    ? 'border-2 border-blue-800 bg-blue-50/40 dark:border-amber-400 dark:bg-slate-900'
                    : 'border-stone-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  En iPhone o iPad (Safari)
                </h4>
                <ol className="mt-2 space-y-1.5 text-base text-slate-700 dark:text-slate-300">
                  <li>
                    1. Toca el botón <strong>Compartir</strong> (cuadrado con
                    flecha hacia arriba).
                  </li>
                  <li>
                    2. Desliza hacia abajo y toca{' '}
                    <strong>“Agregar a pantalla de inicio”</strong>.
                  </li>
                  <li>
                    3. Pulsa <strong>Agregar</strong> arriba a la derecha.
                  </li>
                </ol>
              </div>
            </div>
          </div>

          {/* Step 3: Local Data Backup File */}
          <div className="flex flex-col gap-3 rounded-2xl border border-stone-300 bg-white p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700 dark:bg-slate-900">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Respaldo de contactos, remedios y ficha médica
              </h3>
              <p className="text-base text-slate-600 dark:text-slate-300">
                Guarda un archivo en el teléfono por si algún día cambian de
                equipo.
              </p>
            </div>
            <button
              type="button"
              onClick={onDownloadBackup}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-slate-800 bg-stone-50 px-5 text-base font-bold text-slate-900 hover:bg-stone-200 dark:border-slate-600 dark:bg-slate-800 dark:text-white shrink-0 whitespace-nowrap"
            >
              <Download className="h-5 w-5" />
              <span>Descargar Respaldo</span>
            </button>
          </div>
        </div>

        <div className="mt-7">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[56px] w-full rounded-2xl bg-slate-900 text-lg font-bold text-white hover:bg-slate-800 dark:bg-amber-400 dark:text-slate-950"
          >
            Listo, cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
