import React, { useState } from 'react';
import { Check, Download, Moon, Sun, Volume2, X } from 'lucide-react';
import { OSSettings, TextScale } from '../types';

interface SettingsModalProps {
  settings: OSSettings;
  onUpdateSettings: (next: OSSettings) => void;
  onClose: () => void;
  pwaInstallable: boolean;
  pwaInstalled: boolean;
  isIOS: boolean;
  onInstallPWA: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  onUpdateSettings,
  onClose,
  pwaInstallable,
  pwaInstalled,
  isIOS,
  onInstallPWA,
}) => {
  const [nameInput, setNameInput] = useState(settings.userName);

  const scales: Array<{ id: TextScale; label: string; sample: string }> = [
    { id: 'normal', label: 'Normal', sample: 'Aa' },
    { id: 'large', label: 'Grande', sample: 'Aa' },
    { id: 'xlarge', label: 'Muy Grande', sample: 'Aa' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-stone-300 bg-white p-6 sm:p-8 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-4 border-b border-stone-200 pb-4 dark:border-slate-800">
          <h2
            id="settings-title"
            className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white"
          >
            Ajustes de Tecno Social
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-stone-300 text-slate-700 hover:bg-stone-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label="Cerrar ajustes"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="mt-6 space-y-7">
          {/* User Name */}
          <div>
            <label
              htmlFor="user-name-input"
              className="block text-lg font-bold text-slate-900 dark:text-white mb-2"
            >
              Tu nombre para el saludo
            </label>
            <div className="flex gap-3">
              <input
                id="user-name-input"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Ej. Elena"
                className="min-h-[52px] flex-1 rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({
                    ...settings,
                    userName: nameInput.trim() || 'Elena',
                  })
                }
                className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-blue-800 px-5 text-base font-bold text-white hover:bg-blue-900 dark:bg-amber-400 dark:text-slate-950"
              >
                <Check className="h-5 w-5" />
                <span>Guardar</span>
              </button>
            </div>
          </div>

          {/* Text Size */}
          <div>
            <span className="block text-lg font-bold text-slate-900 dark:text-white mb-3">
              Tamaño de las letras
            </span>
            <div className="grid grid-cols-3 gap-3">
              {scales.map((s) => {
                const active = settings.textScale === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() =>
                      onUpdateSettings({ ...settings, textScale: s.id })
                    }
                    className={`flex min-h-[76px] flex-col items-center justify-center rounded-2xl border-2 px-3 py-3 font-bold transition-colors ${
                      active
                        ? 'border-blue-800 bg-blue-50 text-blue-900 dark:border-amber-400 dark:bg-amber-400/15 dark:text-amber-300'
                        : 'border-stone-300 bg-white text-slate-800 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                    }`}
                  >
                    <span
                      className={
                        s.id === 'normal'
                          ? 'text-lg'
                          : s.id === 'large'
                          ? 'text-2xl'
                          : 'text-3xl'
                      }
                    >
                      {s.sample}
                    </span>
                    <span className="mt-1 text-sm sm:text-base">{s.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* High Contrast Theme */}
          <div>
            <span className="block text-lg font-bold text-slate-900 dark:text-white mb-3">
              Colores de pantalla
            </span>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({ ...settings, highContrastDark: false })
                }
                className={`flex min-h-[64px] items-center justify-center gap-3 rounded-2xl border-2 px-4 py-3 text-base font-bold transition-colors ${
                  !settings.highContrastDark
                    ? 'border-blue-800 bg-blue-50 text-blue-900'
                    : 'border-stone-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                }`}
              >
                <Sun className="h-6 w-6" />
                <span>Claro Suave (Día)</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({ ...settings, highContrastDark: true })
                }
                className={`flex min-h-[64px] items-center justify-center gap-3 rounded-2xl border-2 px-4 py-3 text-base font-bold transition-colors ${
                  settings.highContrastDark
                    ? 'border-amber-400 bg-slate-800 text-amber-300'
                    : 'border-stone-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                }`}
              >
                <Moon className="h-6 w-6" />
                <span>Alto Contraste (Oscuro)</span>
              </button>
            </div>
          </div>

          {/* Voice toggle */}
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-stone-300 p-4 dark:border-slate-700">
            <div className="flex items-center gap-3">
              <Volume2 className="h-6 w-6 text-blue-800 dark:text-amber-400 shrink-0" />
              <div>
                <span className="block text-lg font-bold text-slate-900 dark:text-white">
                  Lectura en voz alta
                </span>
                <span className="block text-sm text-slate-600 dark:text-slate-300">
                  Muestra botones para escuchar mensajes y noticias
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                onUpdateSettings({
                  ...settings,
                  voiceEnabled: !settings.voiceEnabled,
                })
              }
              className={`min-h-[48px] min-w-[100px] rounded-xl px-4 font-bold text-base transition-colors ${
                settings.voiceEnabled
                  ? 'bg-emerald-700 text-white'
                  : 'bg-stone-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {settings.voiceEnabled ? 'Activada' : 'Apagada'}
            </button>
          </div>

          {/* Install & Offline Mode */}
          <div className="rounded-2xl border border-emerald-700/40 bg-emerald-50/50 p-4 dark:border-emerald-700 dark:bg-slate-800">
            <p className="text-base font-bold text-slate-900 dark:text-white mb-1">
              {pwaInstalled
                ? 'Tecno Social ya está instalada en este dispositivo'
                : 'Descargar e instalar en el teléfono (Sin conexión)'}
            </p>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 mb-3">
              Guarda una copia en la memoria del teléfono para usarla aunque la
              señal sea débil o no haya internet.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onInstallPWA();
              }}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-emerald-700 px-5 font-bold text-white hover:bg-emerald-800"
            >
              <Download className="h-5 w-5" />
              <span>
                {pwaInstalled
                  ? 'Ver Copia Sin Conexión y Respaldo'
                  : 'Descargar e Instalar'}
              </span>
            </button>
          </div>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[56px] w-full rounded-2xl bg-slate-900 text-lg font-bold text-white hover:bg-slate-800 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
          >
            Listo, cerrar ajustes
          </button>
        </div>
      </div>
    </div>
  );
};
