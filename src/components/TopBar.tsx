import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Maximize2,
  Minimize2,
  Settings,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AppId } from '../types';

interface TopBarProps {
  activeApp: AppId;
  appTitle: string;
  onGoHome: () => void;
  onOpenSettings: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  isSpeaking: boolean;
  onSpeakSummary?: () => void;
  onStopSpeech: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeApp,
  appTitle,
  onGoHome,
  onOpenSettings,
  isFullscreen,
  onToggleFullscreen,
  isSpeaking,
  onSpeakSummary,
  onStopSpeech,
}) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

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

  return (
    <header className="sticky top-0 z-30 border-b border-stone-300 bg-[#FFFFFF]/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4">
        {activeApp === 'home' ? (
          <>
            {/* Zone 1: Brand Wordmark */}
            <div className="flex items-center gap-3 shrink-0">
              <div
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-800 text-white dark:bg-amber-400 dark:text-slate-950 font-display font-extrabold text-lg"
              >
                TS
              </div>
              <span className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0">
                Tecno Social
              </span>
            </div>

            {/* Zone 2: Clean Date & Live Time */}
            <div className="hidden md:flex items-center gap-3 text-slate-700 dark:text-slate-200">
              <span className="text-lg font-semibold tabular-nums whitespace-nowrap">
                {timeFormatted}
              </span>
              <span aria-hidden="true" className="text-slate-400 dark:text-slate-500">
                ·
              </span>
              <span className="text-base font-medium whitespace-nowrap">
                {capitalizedDate}
              </span>
            </div>

            {/* Zone 3: Practical OS Controls */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={onToggleFullscreen}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm sm:text-base font-semibold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                title={
                  isFullscreen
                    ? 'Salir de pantalla completa'
                    : 'Usar en pantalla completa'
                }
              >
                {isFullscreen ? (
                  <Minimize2 className="h-5 w-5 shrink-0" />
                ) : (
                  <Maximize2 className="h-5 w-5 shrink-0" />
                )}
                <span className="hidden sm:inline">
                  {isFullscreen ? 'Salir Pantalla' : 'Pantalla Completa'}
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenSettings}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-blue-800 px-4 py-2.5 text-sm sm:text-base font-semibold text-white hover:bg-blue-900 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0"
              >
                <Settings className="h-5 w-5 shrink-0" />
                <span>Ajustes</span>
              </button>
            </div>
          </>
        ) : (
          <>
            {/* App Mode: Giant Unmistakable Back to Home Button */}
            <button
              type="button"
              onClick={() => {
                onStopSpeech();
                onGoHome();
              }}
              className="inline-flex min-h-[52px] items-center gap-2.5 rounded-xl bg-slate-900 px-5 py-3 text-base sm:text-lg font-bold text-white hover:bg-slate-800 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-6 w-6 shrink-0" />
              <span>Volver al Inicio</span>
            </button>

            <h1 className="font-display text-lg sm:text-2xl font-bold text-slate-900 dark:text-white truncate">
              {appTitle}
            </h1>

            <div className="flex items-center gap-2 shrink-0">
              {onSpeakSummary && (
                <button
                  type="button"
                  onClick={isSpeaking ? onStopSpeech : onSpeakSummary}
                  className={`inline-flex min-h-[52px] items-center gap-2 rounded-xl border px-4 py-2.5 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isSpeaking
                      ? 'border-red-700 bg-red-700 text-white hover:bg-red-800'
                      : 'border-stone-300 bg-stone-50 text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800'
                  }`}
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="h-5 w-5 shrink-0" />
                      <span className="hidden sm:inline">Detener Voz</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-5 w-5 shrink-0" />
                      <span className="hidden sm:inline">Escuchar</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </header>
  );
};
