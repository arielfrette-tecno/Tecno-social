import React from 'react';
import { Laptop, Maximize2, Smartphone, Tablet, X } from 'lucide-react';

interface OSGuideModalProps {
  onClose: () => void;
  onToggleFullscreen: () => void;
  isFullscreen: boolean;
  pwaInstallable: boolean;
  isIOS: boolean;
  onInstallPWA: () => void;
}

export const OSGuideModal: React.FC<OSGuideModalProps> = ({
  onClose,
  onToggleFullscreen,
  isFullscreen,
  pwaInstallable,
  isIOS,
  onInstallPWA,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="os-guide-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-stone-300 bg-white p-6 sm:p-8 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-4 border-b border-stone-200 pb-4 dark:border-slate-800">
          <h2
            id="os-guide-title"
            className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white"
          >
            Usar Tecno Social como Sistema Operativo
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-stone-300 text-slate-700 hover:bg-stone-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label="Cerrar guía"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="mt-6 space-y-5 text-base sm:text-lg text-slate-700 dark:text-slate-200">
          <p className="leading-relaxed">
            Tecno Social funciona como un <strong>entorno completo de inicio</strong>{' '}
            sin menús complicados. Puedes usarlo en cualquier teléfono, tablet o
            computadora como pantalla principal siguiendo estos pasos:
          </p>

          <div className="rounded-2xl border border-stone-300 bg-stone-50 p-5 dark:border-slate-700 dark:bg-slate-950">
            <div className="flex items-center gap-3 font-display text-xl font-bold text-slate-900 dark:text-white">
              <Laptop className="h-6 w-6 text-blue-800 dark:text-amber-400" />
              <span>1. En Computadora (Windows, Mac o Linux)</span>
            </div>
            <p className="mt-2 leading-relaxed">
              Pulsa el botón <strong>Pantalla Completa</strong> arriba (o la
              tecla <strong>F11</strong>) para ocultar las barras del navegador.
              También puedes instalarlo como aplicación de escritorio y fijarlo al
              inicio automático al encender el equipo.
            </p>
            {!isFullscreen && (
              <button
                type="button"
                onClick={onToggleFullscreen}
                className="mt-3 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-blue-800 px-4 font-bold text-white hover:bg-blue-900 dark:bg-amber-400 dark:text-slate-950"
              >
                <Maximize2 className="h-5 w-5" />
                <span>Probar Pantalla Completa ahora</span>
              </button>
            )}
          </div>

          <div className="rounded-2xl border border-stone-300 bg-stone-50 p-5 dark:border-slate-700 dark:bg-slate-950">
            <div className="flex items-center gap-3 font-display text-xl font-bold text-slate-900 dark:text-white">
              <Tablet className="h-6 w-6 text-teal-700 dark:text-teal-400" />
              <span>2. En Tablet Android o Teléfono</span>
            </div>
            <p className="mt-2 leading-relaxed">
              Instala Tecno Social en la pantalla de inicio desde Chrome o Safari para
              que se abra sin dirección web, exactamente como una app nativa. En
              Android también puede fijarse en modo quiosco o pantalla fija para
              evitar cierres accidentales.
            </p>
            {pwaInstallable && (
              <button
                type="button"
                onClick={onInstallPWA}
                className="mt-3 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-teal-700 px-4 font-bold text-white hover:bg-teal-800"
              >
                <span>Instalar Tecno Social en este dispositivo</span>
              </button>
            )}
            {isIOS && (
              <p className="mt-2 text-sm font-semibold text-blue-900 dark:text-amber-300">
                En iPhone o iPad: toca el botón Compartir en Safari y elige
                “Agregar a pantalla de inicio”.
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-stone-300 bg-stone-50 p-5 dark:border-slate-700 dark:bg-slate-950">
            <div className="flex items-center gap-3 font-display text-xl font-bold text-slate-900 dark:text-white">
              <Smartphone className="h-6 w-6 text-emerald-700 dark:text-emerald-400" />
              <span>3. ¿Se puede reemplazar todo el sistema Android o PC?</span>
            </div>
            <p className="mt-2 leading-relaxed">
              Una página web no sustituye el núcleo interno de Windows o Android,
              pero al instalarse como PWA en modo quiosco o pantalla completa (o
              en una distribución Linux liviana con navegador en arranque
              automático) el adulto mayor <strong>solo ve y usa Tecno Social</strong>.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[56px] w-full rounded-2xl bg-slate-900 text-lg font-bold text-white hover:bg-slate-800 dark:bg-amber-400 dark:text-slate-950"
          >
            Entendido, volver
          </button>
        </div>
      </div>
    </div>
  );
};
