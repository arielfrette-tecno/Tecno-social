import React, { useState } from 'react';
import { CheckCircle2, Circle, Plus, RotateCcw, Trash2, Volume2 } from 'lucide-react';
import { MedicationItem, MedPeriod } from '../../types';

interface MedicationsAppProps {
  medications: MedicationItem[];
  onToggleTaken: (id: string) => void;
  onAddMedication: (med: MedicationItem) => void;
  onDeleteMedication: (id: string) => void;
  onResetDay: () => void;
  onSpeak: (text: string) => void;
  voiceEnabled: boolean;
}

export const MedicationsApp: React.FC<MedicationsAppProps> = ({
  medications,
  onToggleTaken,
  onAddMedication,
  onDeleteMedication,
  onResetDay,
  onSpeak,
  voiceEnabled,
}) => {
  const [periodFilter, setPeriodFilter] = useState<'todos' | MedPeriod>(
    'todos'
  );
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [dose, setDose] = useState('');
  const [time, setTime] = useState('09:00');
  const [period, setPeriod] = useState<MedPeriod>('mañana');

  const filtered =
    periodFilter === 'todos'
      ? medications
      : medications.filter((m) => m.period === periodFilter);

  const takenCount = medications.filter((m) => m.takenToday).length;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddMedication({
      id: `med-${Date.now()}`,
      name: name.trim(),
      dose: dose.trim() || '1 dosis según indicación médica',
      time,
      period,
      takenToday: false,
    });
    setName('');
    setDose('');
    setShowAdd(false);
  };

  const periods: Array<{ id: 'todos' | MedPeriod; label: string }> = [
    { id: 'todos', label: 'Todos' },
    { id: 'mañana', label: 'Mañana' },
    { id: 'mediodía', label: 'Mediodía' },
    { id: 'noche', label: 'Noche' },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Progress & Actions */}
      <div className="mb-6 flex flex-col gap-4 rounded-3xl border border-stone-300 bg-white p-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Progreso de hoy:{' '}
            <span className="tabular-nums">
              {takenCount} de {medications.length}
            </span>{' '}
            tomados
          </h2>
          <p className="mt-1 text-base text-slate-600 dark:text-slate-300">
            Pulsa el botón verde cuando ya hayas tomado cada medicamento.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setShowAdd(!showAdd)}
            className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl bg-slate-900 px-5 text-base font-bold text-white hover:bg-slate-800 dark:bg-amber-400 dark:text-slate-950"
          >
            <Plus className="h-5 w-5" />
            <span>Agregar Pastilla</span>
          </button>

          <button
            type="button"
            onClick={onResetDay}
            className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl border border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <RotateCcw className="h-5 w-5" />
            <span>Reiniciar Día</span>
          </button>
        </div>
      </div>

      {/* Add Form */}
      {showAdd && (
        <form
          onSubmit={handleCreate}
          className="mb-6 rounded-3xl border border-stone-300 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-4">
            Nuevo recordatorio de medicamento
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                Nombre del medicamento
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Calcio"
                className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                Dosis o indicación
              </label>
              <input
                type="text"
                value={dose}
                onChange={(e) => setDose(e.target.value)}
                placeholder="Ej. 1 pastilla con agua"
                className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                Hora recomendada
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                Momento del día
              </label>
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value as MedPeriod)}
                className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                <option value="mañana">Mañana</option>
                <option value="mediodía">Mediodía</option>
                <option value="noche">Noche</option>
              </select>
            </div>
          </div>
          <div className="mt-5 flex gap-3">
            <button
              type="submit"
              className="min-h-[52px] rounded-2xl bg-emerald-700 px-6 text-lg font-bold text-white hover:bg-emerald-800"
            >
              Guardar Medicamento
            </button>
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="min-h-[52px] rounded-2xl border border-stone-300 bg-white px-6 text-lg font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}

      {/* Segmented Period Filter */}
      <div
        role="tablist"
        aria-label="Filtrar por momento del día"
        className="mb-6 grid grid-cols-2 gap-2 rounded-2xl bg-stone-200/80 p-1.5 sm:grid-cols-4 dark:bg-slate-800"
      >
        {periods.map((p) => {
          const active = periodFilter === p.id;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setPeriodFilter(p.id)}
              className={`min-h-[48px] rounded-xl px-4 text-base sm:text-lg font-bold transition-colors ${
                active
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-amber-300'
                  : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {/* Medications List */}
      <div className="space-y-4">
        {filtered.map((med) => (
          <article
            key={med.id}
            className={`flex flex-col justify-between gap-5 rounded-3xl border p-6 sm:flex-row sm:items-center ${
              med.takenToday
                ? 'border-emerald-700 bg-emerald-50/60 dark:border-emerald-500 dark:bg-emerald-950/25'
                : 'border-stone-300 bg-white dark:border-slate-800 dark:bg-slate-900'
            }`}
          >
            <div className="space-y-1.5">
              <p className="text-base font-bold text-slate-600 dark:text-slate-300">
                <span className="tabular-nums text-lg text-slate-900 dark:text-white">
                  {med.time}
                </span>{' '}
                <span aria-hidden="true">·</span>{' '}
                <span className="capitalize">{med.period}</span>{' '}
                <span aria-hidden="true">·</span>{' '}
                <span
                  className={
                    med.takenToday
                      ? 'text-emerald-800 dark:text-emerald-300'
                      : 'text-amber-800 dark:text-amber-300'
                  }
                >
                  {med.takenToday ? 'Tomado hoy' : 'Pendiente'}
                </span>
              </p>

              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                {med.name}
              </h3>

              <p className="text-lg text-slate-700 dark:text-slate-200">
                {med.dose}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onToggleTaken(med.id)}
                className={`inline-flex min-h-[58px] items-center justify-center gap-2.5 rounded-2xl px-6 text-lg font-bold transition-colors whitespace-nowrap ${
                  med.takenToday
                    ? 'border-2 border-emerald-700 bg-white text-emerald-900 hover:bg-emerald-100 dark:bg-slate-900 dark:text-emerald-300'
                    : 'bg-emerald-700 text-white hover:bg-emerald-800'
                }`}
              >
                {med.takenToday ? (
                  <>
                    <CheckCircle2 className="h-6 w-6" />
                    <span>Ya lo tomé</span>
                  </>
                ) : (
                  <>
                    <Circle className="h-6 w-6" />
                    <span>Marcar tomado</span>
                  </>
                )}
              </button>

              {voiceEnabled && (
                <button
                  type="button"
                  onClick={() =>
                    onSpeak(
                      `${med.name}, a las ${med.time}. ${med.dose}. Estado: ${
                        med.takenToday ? 'Ya lo tomaste hoy' : 'Pendiente'
                      }`
                    )
                  }
                  aria-label={`Escuchar ${med.name}`}
                  className="inline-flex h-[58px] w-[58px] items-center justify-center rounded-2xl border border-stone-300 bg-stone-50 text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <Volume2 className="h-6 w-6" />
                </button>
              )}

              <button
                type="button"
                onClick={() => onDeleteMedication(med.id)}
                aria-label={`Quitar ${med.name}`}
                className="inline-flex h-[58px] w-[58px] items-center justify-center rounded-2xl border border-stone-300 text-red-700 hover:bg-red-50 dark:border-slate-700 dark:text-red-400 dark:hover:bg-red-950/40"
              >
                <Trash2 className="h-6 w-6" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
