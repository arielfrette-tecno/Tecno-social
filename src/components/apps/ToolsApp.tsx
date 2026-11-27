import React, { useState } from 'react';
import {
  Calculator,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Delete,
  Lightbulb,
  Search,
  Volume2,
  X,
} from 'lucide-react';

interface ToolsAppProps {
  onSpeak: (text: string) => void;
  voiceEnabled: boolean;
}

type ToolTab = 'calculator' | 'magnifier' | 'calendar' | 'flashlight';

export const ToolsApp: React.FC<ToolsAppProps> = ({
  onSpeak,
  voiceEnabled,
}) => {
  const [tab, setTab] = useState<ToolTab>('calculator');

  // Calculator state
  const [calcExpr, setCalcExpr] = useState('0');
  const [justEvaluated, setJustEvaluated] = useState(false);

  // Magnifier state
  const [zoomText, setZoomText] = useState(
    'Escribe o pega aquí cualquier texto pequeño para leerlo en tamaño gigante.'
  );
  const [zoomSize, setZoomSize] = useState(36);

  // Calendar state
  const [calDate, setCalDate] = useState(() => new Date());

  // Flashlight fullscreen overlay
  const [lightOn, setLightOn] = useState(false);

  const handleCalcPress = (val: string) => {
    if (val === 'C') {
      setCalcExpr('0');
      setJustEvaluated(false);
      return;
    }
    if (val === 'DEL') {
      setCalcExpr((prev) => (prev.length <= 1 ? '0' : prev.slice(0, -1)));
      setJustEvaluated(false);
      return;
    }
    if (val === '=') {
      try {
        const sanitized = calcExpr
          .replace(/×/g, '*')
          .replace(/÷/g, '/')
          .replace(/[^0-9+\-*/.]/g, '');
        if (!sanitized) return;
        // Safe arithmetic evaluation without arbitrary code
        const result = Function(`"use strict"; return (${sanitized})`)();
        if (typeof result === 'number' && Number.isFinite(result)) {
          const formatted = Number.isInteger(result)
            ? String(result)
            : String(Number(result.toFixed(4)));
          setCalcExpr(formatted);
          setJustEvaluated(true);
        }
      } catch {
        setCalcExpr('Error');
        setJustEvaluated(true);
      }
      return;
    }

    const isOp = ['+', '-', '×', '÷'].includes(val);
    setCalcExpr((prev) => {
      if (prev === 'Error') return isOp ? '0' : val;
      if (justEvaluated && !isOp) return val;
      if (prev === '0' && !isOp && val !== '.') return val;
      return prev + val;
    });
    setJustEvaluated(false);
  };

  // Calendar calculations
  const year = calDate.getFullYear();
  const month = calDate.getMonth();
  const monthName = calDate.toLocaleDateString('es-ES', {
    month: 'long',
    year: 'numeric',
  });
  const firstDayOffset = (new Date(year, month, 1).getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  const isCurrentMonth =
    today.getFullYear() === year && today.getMonth() === month;

  const tabs: Array<{ id: ToolTab; label: string; icon: React.ReactNode }> = [
    {
      id: 'calculator',
      label: 'Calculadora',
      icon: <Calculator className="h-5 w-5" />,
    },
    {
      id: 'magnifier',
      label: 'Lupa de Texto',
      icon: <Search className="h-5 w-5" />,
    },
    {
      id: 'calendar',
      label: 'Calendario',
      icon: <CalendarDays className="h-5 w-5" />,
    },
    {
      id: 'flashlight',
      label: 'Linterna',
      icon: <Lightbulb className="h-5 w-5" />,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Flashlight Pure White Overlay */}
      {lightOn && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white p-6"
          role="dialog"
          aria-modal="true"
        >
          <p className="mb-6 text-2xl font-bold text-slate-900">
            Linterna de pantalla encendida
          </p>
          <button
            type="button"
            onClick={() => setLightOn(false)}
            className="inline-flex min-h-[68px] items-center gap-3 rounded-2xl bg-slate-900 px-8 text-2xl font-bold text-white"
          >
            <X className="h-7 w-7" />
            <span>Apagar Linterna</span>
          </button>
        </div>
      )}

      {/* Segmented Tool Selector */}
      <div
        role="tablist"
        aria-label="Herramientas disponibles"
        className="mb-6 grid grid-cols-2 gap-2 rounded-2xl bg-stone-200/80 p-1.5 sm:grid-cols-4 dark:bg-slate-800"
      >
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={`flex min-h-[52px] items-center justify-center gap-2 rounded-xl px-4 text-base sm:text-lg font-bold transition-colors whitespace-nowrap ${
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

      {/* Tool 1: Giant Calculator */}
      {tab === 'calculator' && (
        <section className="mx-auto max-w-md rounded-3xl border border-stone-300 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border-2 border-stone-300 bg-stone-50 p-5 dark:border-slate-700 dark:bg-slate-950">
            <span className="font-display text-4xl font-extrabold tabular-nums text-slate-900 dark:text-white truncate">
              {calcExpr}
            </span>
            {voiceEnabled && (
              <button
                type="button"
                onClick={() => onSpeak(`El resultado es ${calcExpr}`)}
                aria-label="Escuchar número en pantalla"
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-800 text-white dark:bg-amber-400 dark:text-slate-950"
              >
                <Volume2 className="h-6 w-6" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-4 gap-3">
            {[
              '7',
              '8',
              '9',
              '÷',
              '4',
              '5',
              '6',
              '×',
              '1',
              '2',
              '3',
              '-',
              '0',
              '.',
              '=',
              '+',
            ].map((btn) => {
              const isEquals = btn === '=';
              const isOperator = ['÷', '×', '-', '+'].includes(btn);
              return (
                <button
                  key={btn}
                  type="button"
                  onClick={() => handleCalcPress(btn)}
                  className={`min-h-[64px] rounded-2xl text-2xl font-extrabold transition-colors ${
                    isEquals
                      ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                      : isOperator
                      ? 'bg-blue-800 text-white hover:bg-blue-900 dark:bg-amber-400 dark:text-slate-950'
                      : 'border border-stone-300 bg-stone-50 text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700'
                  }`}
                >
                  {btn}
                </button>
              );
            })}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleCalcPress('C')}
              className="min-h-[56px] rounded-2xl bg-red-700 text-lg font-bold text-white hover:bg-red-800"
            >
              Borrar Todo
            </button>
            <button
              type="button"
              onClick={() => handleCalcPress('DEL')}
              className="flex min-h-[56px] items-center justify-center gap-2 rounded-2xl border border-stone-300 bg-stone-50 text-lg font-bold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <Delete className="h-5 w-5" />
              <span>Borrar Último</span>
            </button>
          </div>
        </section>
      )}

      {/* Tool 2: Text Magnifier */}
      {tab === 'magnifier' && (
        <section className="rounded-3xl border border-stone-300 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Agrandador de Texto
            </h2>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setZoomSize((s) => Math.max(22, s - 6))}
                className="min-h-[48px] rounded-xl border border-stone-300 bg-stone-50 px-4 text-lg font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                Más pequeño
              </button>
              <button
                type="button"
                onClick={() => setZoomSize((s) => Math.min(56, s + 6))}
                className="min-h-[48px] rounded-xl bg-blue-800 px-4 text-lg font-bold text-white dark:bg-amber-400 dark:text-slate-950"
              >
                Más grande
              </button>
            </div>
          </div>

          <textarea
            rows={2}
            value={zoomText}
            onChange={(e) => setZoomText(e.target.value)}
            className="w-full rounded-2xl border-2 border-stone-300 bg-stone-50 p-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            placeholder="Escribe aquí lo que quieras ver en letra gigante..."
          />

          <div className="rounded-2xl border-2 border-stone-300 bg-stone-50 p-6 dark:border-slate-700 dark:bg-slate-950">
            <p
              style={{ fontSize: `${zoomSize}px`, lineHeight: 1.35 }}
              className="font-bold text-slate-900 dark:text-amber-300 break-words"
            >
              {zoomText || 'Tu texto aparecerá aquí en grande.'}
            </p>
          </div>
        </section>
      )}

      {/* Tool 3: Clear Spanish Monthly Calendar */}
      {tab === 'calendar' && (
        <section className="rounded-3xl border border-stone-300 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-6 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setCalDate(new Date(year, month - 1, 1))}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl border border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <ChevronLeft className="h-6 w-6" />
              <span className="hidden sm:inline">Mes Anterior</span>
            </button>

            <h2 className="font-display text-2xl sm:text-3xl font-bold capitalize text-slate-900 dark:text-white">
              {monthName}
            </h2>

            <button
              type="button"
              onClick={() => setCalDate(new Date(year, month + 1, 1))}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl border border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <span className="hidden sm:inline">Mes Siguiente</span>
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center">
            {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((d) => (
              <div
                key={d}
                className="py-2 text-base sm:text-lg font-bold text-slate-600 dark:text-slate-300"
              >
                {d}
              </div>
            ))}

            {Array.from({ length: firstDayOffset }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}

            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const dayNum = idx + 1;
              const isToday = isCurrentMonth && today.getDate() === dayNum;
              return (
                <div
                  key={dayNum}
                  className={`flex min-h-[52px] items-center justify-center rounded-2xl text-lg sm:text-xl font-bold tabular-nums ${
                    isToday
                      ? 'bg-blue-800 text-white dark:bg-amber-400 dark:text-slate-950'
                      : 'border border-stone-200 bg-stone-50 text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100'
                  }`}
                >
                  {dayNum}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Tool 4: Screen Flashlight */}
      {tab === 'flashlight' && (
        <section className="rounded-3xl border border-stone-300 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <Lightbulb className="mx-auto h-16 w-16 text-amber-600 dark:text-amber-400" />
          <h2 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Linterna de Pantalla
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-lg text-slate-700 dark:text-slate-300">
            Ilumina la habitación poniendo toda la pantalla en color blanco
            brillante. Toca el botón de abajo para encenderla.
          </p>
          <button
            type="button"
            onClick={() => setLightOn(true)}
            className="mt-6 inline-flex min-h-[64px] items-center gap-3 rounded-2xl bg-amber-600 px-8 text-xl font-bold text-white hover:bg-amber-700"
          >
            <Lightbulb className="h-7 w-7" />
            <span>Encender Luz Blanca</span>
          </button>
        </section>
      )}
    </div>
  );
};
