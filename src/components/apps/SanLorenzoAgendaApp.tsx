import React, { useState } from 'react';
import {
  BellPlus,
  CalendarCheck,
  Check,
  ExternalLink,
  Landmark,
  MapPin,
  Music,
  Plus,
  ShoppingBag,
  Volume2,
} from 'lucide-react';
import { CulturalCategory, CulturalEvent } from '../../types';

interface SanLorenzoAgendaAppProps {
  events: CulturalEvent[];
  onToggleGoing: (id: string) => void;
  onAddEvent: (event: CulturalEvent) => void;
  onSaveReminderNote: (event: CulturalEvent) => void;
  onSpeak: (text: string) => void;
  voiceEnabled: boolean;
}

type AgendaFilter = 'Todos' | CulturalCategory | 'Mis Anotados';

export const SanLorenzoAgendaApp: React.FC<SanLorenzoAgendaAppProps> = ({
  events,
  onToggleGoing,
  onAddEvent,
  onSaveReminderNote,
  onSpeak,
  voiceEnabled,
}) => {
  const [filter, setFilter] = useState<AgendaFilter>('Todos');
  const [showAdd, setShowAdd] = useState(false);
  const [reminderSavedId, setReminderSavedId] = useState<string | null>(null);

  // Add event form
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CulturalCategory>('Feria');
  const [dateLabel, setDateLabel] = useState('');
  const [timeLabel, setTimeLabel] = useState('');
  const [venue, setVenue] = useState('Paseo del Pino');
  const [address, setAddress] = useState('Av. San Martín 1562, San Lorenzo');
  const [description, setDescription] = useState('');

  const filteredEvents = events.filter((ev) => {
    if (filter === 'Todos') return true;
    if (filter === 'Mis Anotados') return ev.going;
    return ev.category === filter;
  });

  const goingCount = events.filter((e) => e.going).length;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddEvent({
      id: `sl-${Date.now()}`,
      title: title.trim(),
      category,
      dateLabel: dateLabel.trim() || 'Próximo fin de semana',
      timeLabel: timeLabel.trim() || '18:00 hs',
      venue: venue.trim() || 'Espacio Municipal de San Lorenzo',
      address: address.trim() || 'San Lorenzo, Santa Fe',
      accessibilityNote: 'Actividad agregada por ti o tu familia',
      description:
        description.trim() ||
        'Encuentro cultural y recreativo en la ciudad de San Lorenzo.',
      freeEntry: true,
      going: true,
    });
    setTitle('');
    setDateLabel('');
    setTimeLabel('');
    setDescription('');
    setShowAdd(false);
  };

  const handleRemind = (ev: CulturalEvent) => {
    onSaveReminderNote(ev);
    setReminderSavedId(ev.id);
    setTimeout(() => setReminderSavedId(null), 3500);
  };

  const filterTabs: Array<{ id: AgendaFilter; label: string }> = [
    { id: 'Todos', label: 'Todos' },
    { id: 'Feria', label: 'Ferias' },
    { id: 'Recital', label: 'Recitales' },
    { id: 'Teatro y Museos', label: 'Teatro y Museos' },
    { id: 'Mis Anotados', label: `Mis Anotados (${goingCount})` },
  ];

  const getCategoryIcon = (cat: CulturalCategory) => {
    switch (cat) {
      case 'Feria':
        return <ShoppingBag className="h-6 w-6" />;
      case 'Recital':
        return <Music className="h-6 w-6" />;
      case 'Teatro y Museos':
        return <Landmark className="h-6 w-6" />;
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      {/* Header Banner */}
      <section className="rounded-3xl border border-stone-300 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-base font-bold text-blue-800 dark:text-amber-300">
              Municipalidad de San Lorenzo · Santa Fe, Argentina
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Ferias, Recitales y Cultura en la Ciudad
            </h2>
            <p className="mt-2 text-base sm:text-lg text-slate-700 dark:text-slate-300">
              Consulta horarios, direcciones accesibles y marca los eventos a
              los que te gustaría ir.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAdd((prev) => !prev)}
            className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 text-lg font-bold text-white hover:bg-slate-800 dark:bg-amber-400 dark:text-slate-950 shrink-0 whitespace-nowrap"
          >
            <Plus className="h-6 w-6" />
            <span>{showAdd ? 'Cerrar formulario' : 'Agregar Evento'}</span>
          </button>
        </div>
      </section>

      {/* Optional Add New Local Event Form */}
      {showAdd && (
        <form
          onSubmit={handleCreate}
          className="rounded-3xl border border-stone-300 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4"
        >
          <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Anotar una feria o recital de San Lorenzo
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                Nombre de la feria o recital
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej. Peña en el Parador Turístico"
                className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                Tipo de actividad
              </label>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as CulturalCategory)
                }
                className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                <option value="Feria">Feria</option>
                <option value="Recital">Recital</option>
                <option value="Teatro y Museos">Teatro y Museos</option>
              </select>
            </div>
            <div>
              <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                Día o fecha
              </label>
              <input
                type="text"
                value={dateLabel}
                onChange={(e) => setDateLabel(e.target.value)}
                placeholder="Ej. Domingo 6 de diciembre"
                className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                Horario
              </label>
              <input
                type="text"
                value={timeLabel}
                onChange={(e) => setTimeLabel(e.target.value)}
                placeholder="Ej. 18:30 hs"
                className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                Lugar o Centro Cultural
              </label>
              <input
                type="text"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                Dirección
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
          </div>
          <div>
            <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
              Detalles
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ej. Música folclórica, feria de artesanos y entrada libre"
              className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              className="min-h-[54px] rounded-2xl bg-emerald-700 px-6 text-lg font-bold text-white hover:bg-emerald-800"
            >
              Guardar en la Agenda
            </button>
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="min-h-[54px] rounded-2xl border border-stone-300 bg-white px-6 text-lg font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}

      {/* Segmented Category Filter */}
      <div
        role="tablist"
        aria-label="Filtrar agenda de San Lorenzo"
        className="grid grid-cols-2 gap-2 rounded-2xl bg-stone-200/80 p-1.5 sm:grid-cols-3 lg:grid-cols-5 dark:bg-slate-800"
      >
        {filterTabs.map((t) => {
          const active = filter === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(t.id)}
              className={`min-h-[50px] rounded-xl px-3 text-base font-bold transition-colors whitespace-nowrap ${
                active
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-amber-300'
                  : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Events List */}
      {filteredEvents.length === 0 ? (
        <div className="rounded-3xl border border-stone-300 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xl font-bold text-slate-800 dark:text-white">
            No hay eventos en esta categoría por ahora.
          </p>
          <p className="mt-2 text-lg text-slate-600 dark:text-slate-300">
            Pulsa “Todos” arriba para ver todas las ferias y recitales de San
            Lorenzo.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredEvents.map((ev) => (
            <article
              key={ev.id}
              className={`rounded-3xl border p-6 sm:p-8 ${
                ev.going
                  ? 'border-2 border-emerald-700 bg-emerald-50/40 dark:border-emerald-500 dark:bg-emerald-950/20'
                  : 'border-stone-300 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="flex flex-wrap items-center gap-3 text-base font-bold text-slate-700 dark:text-slate-300">
                <span className="inline-flex items-center gap-2 text-blue-900 dark:text-amber-300">
                  {getCategoryIcon(ev.category)}
                  <span>{ev.category}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>{ev.dateLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{ev.timeLabel}</span>
                {ev.freeEntry && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-800 dark:text-emerald-300">
                      Entrada gratuita
                    </span>
                  </>
                )}
              </div>

              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                {ev.title}
              </h3>

              <div className="mt-3 flex items-start gap-2.5 text-lg font-semibold text-slate-800 dark:text-slate-200">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-blue-800 dark:text-amber-400" />
                <div>
                  <span className="block">{ev.venue}</span>
                  <span className="block text-base font-normal text-slate-600 dark:text-slate-300">
                    {ev.address}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-lg sm:text-xl leading-relaxed text-slate-800 dark:text-slate-200">
                {ev.description}
              </p>

              <p className="mt-3 text-base font-semibold text-slate-600 dark:text-slate-400">
                Comodidad: {ev.accessibilityNote}
              </p>

              {reminderSavedId === ev.id && (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-emerald-700 bg-emerald-100 px-4 py-2.5 text-base font-bold text-emerald-950 dark:bg-emerald-950 dark:text-emerald-200"
                >
                  Recordatorio guardado en “Mensajes y Notas”.
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-stone-200 pt-5 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => onToggleGoing(ev.id)}
                  className={`inline-flex min-h-[56px] items-center gap-2.5 rounded-2xl px-6 text-lg font-bold transition-colors ${
                    ev.going
                      ? 'border-2 border-emerald-700 bg-white text-emerald-900 hover:bg-emerald-100 dark:bg-slate-900 dark:text-emerald-300'
                      : 'bg-emerald-700 text-white hover:bg-emerald-800'
                  }`}
                >
                  {ev.going ? (
                    <>
                      <Check className="h-6 w-6" />
                      <span>Anotado: Quiero ir</span>
                    </>
                  ) : (
                    <>
                      <CalendarCheck className="h-6 w-6" />
                      <span>Me anoto · Quiero ir</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleRemind(ev)}
                  className="inline-flex min-h-[56px] items-center gap-2 rounded-2xl border border-stone-300 bg-stone-50 px-5 text-base sm:text-lg font-bold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <BellPlus className="h-5 w-5" />
                  <span>Guardar en Mis Notas</span>
                </button>

                {voiceEnabled && (
                  <button
                    type="button"
                    onClick={() =>
                      onSpeak(
                        `${ev.category}: ${ev.title}. ${ev.dateLabel} a las ${ev.timeLabel}, en ${ev.venue}, ${ev.address}. ${ev.description}`
                      )
                    }
                    className="inline-flex min-h-[56px] items-center gap-2 rounded-2xl bg-blue-800 px-5 text-base sm:text-lg font-bold text-white hover:bg-blue-900 dark:bg-amber-400 dark:text-slate-950"
                  >
                    <Volume2 className="h-5 w-5" />
                    <span>Escuchar</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Official Municipal Portal Reference */}
      <section className="rounded-3xl border border-stone-300 bg-stone-50 p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Portal Oficial de la Municipalidad de San Lorenzo
            </h3>
            <p className="mt-1 text-base text-slate-700 dark:text-slate-300">
              Para verificar cambios de clima o programación semanal oficial de
              la Subsecretaría de Cultura.
            </p>
          </div>
          <a
            href="https://sanlorenzo.gob.ar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border-2 border-blue-800 bg-white px-5 text-base font-bold text-blue-900 hover:bg-blue-50 dark:border-amber-400 dark:bg-slate-950 dark:text-amber-300 shrink-0 whitespace-nowrap"
          >
            <span>Abrir sanlorenzo.gob.ar</span>
            <ExternalLink className="h-5 w-5" />
          </a>
        </div>
      </section>
    </div>
  );
};
