import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Pause, Play, Radio, Volume2 } from 'lucide-react';
import { DAILY_ARTICLES } from '../../data/defaults';

interface RadioNewsAppProps {
  onSpeak: (text: string) => void;
  voiceEnabled: boolean;
}

interface Station {
  id: string;
  name: string;
  description: string;
  notes: number[];
  tempoMs: number;
  wave: OscillatorType;
}

const STATIONS: Station[] = [
  {
    id: 'piano',
    name: 'Emisora 1 · Melodías Suaves',
    description: 'Notas armónicas tranquilas para acompañar la tarde',
    notes: [261.63, 329.63, 392.0, 493.88, 392.0, 329.63],
    tempoMs: 900,
    wave: 'sine',
  },
  {
    id: 'classical',
    name: 'Emisora 2 · Serenata Nocturna',
    description: 'Acordes cálidos de tono grave y pausado',
    notes: [220.0, 261.63, 329.63, 392.0, 329.63, 293.66],
    tempoMs: 1150,
    wave: 'triangle',
  },
  {
    id: 'morning',
    name: 'Emisora 3 · Despertar Alegre',
    description: 'Sonidos claros y luminosos para empezar el día',
    notes: [293.66, 369.99, 440.0, 587.33, 440.0, 369.99],
    tempoMs: 750,
    wave: 'sine',
  },
];

export const RadioNewsApp: React.FC<RadioNewsAppProps> = ({
  onSpeak,
  voiceEnabled,
}) => {
  const [activeStationId, setActiveStationId] = useState<string>(
    STATIONS[0].id
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const noteIdxRef = useRef(0);

  const stopAudio = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    gainRef.current = null;
  };

  useEffect(() => {
    return () => stopAudio();
  }, []);

  useEffect(() => {
    if (gainRef.current && audioCtxRef.current) {
      gainRef.current.gain.setTargetAtTime(
        volume * 0.2,
        audioCtxRef.current.currentTime,
        0.08
      );
    }
  }, [volume]);

  useEffect(() => {
    stopAudio();
    if (!isPlaying) return;

    const station =
      STATIONS.find((s) => s.id === activeStationId) || STATIONS[0];
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    const masterGain = ctx.createGain();
    masterGain.gain.value = volume * 0.2;
    masterGain.connect(ctx.destination);

    audioCtxRef.current = ctx;
    gainRef.current = masterGain;
    noteIdxRef.current = 0;

    const playNote = () => {
      if (!audioCtxRef.current || !gainRef.current) return;
      const freq = station.notes[noteIdxRef.current % station.notes.length];
      noteIdxRef.current += 1;

      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = station.wave;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      env.gain.setValueAtTime(0.001, ctx.currentTime);
      env.gain.exponentialRampToValueAtTime(0.6, ctx.currentTime + 0.15);
      env.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + station.tempoMs / 1000
      );

      osc.connect(env);
      env.connect(masterGain);

      osc.start();
      osc.stop(ctx.currentTime + station.tempoMs / 1000 + 0.05);
    };

    playNote();
    timerRef.current = window.setInterval(playNote, station.tempoMs);

    return () => stopAudio();
  }, [isPlaying, activeStationId]);

  const currentStation =
    STATIONS.find((s) => s.id === activeStationId) || STATIONS[0];

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 space-y-8">
      {/* Radio Player Section */}
      <section className="rounded-3xl border border-stone-300 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-700 text-white">
              <Radio className="h-8 w-8" />
            </div>
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                {currentStation.name}
              </h2>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
                {isPlaying
                  ? 'Sonando ahora · Música tranquila sin cortes'
                  : currentStation.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className={`inline-flex min-h-[60px] items-center justify-center gap-3 rounded-2xl px-7 text-xl font-bold transition-colors shrink-0 ${
              isPlaying
                ? 'bg-red-700 text-white hover:bg-red-800'
                : 'bg-indigo-700 text-white hover:bg-indigo-800'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="h-6 w-6" />
                <span>Pausar Radio</span>
              </>
            ) : (
              <>
                <Play className="h-6 w-6" />
                <span>Encender Radio</span>
              </>
            )}
          </button>
        </div>

        {/* Station Selector */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {STATIONS.map((s) => {
            const active = s.id === activeStationId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setActiveStationId(s.id);
                  setIsPlaying(true);
                }}
                className={`min-h-[60px] rounded-2xl border-2 px-4 py-3 text-left transition-colors ${
                  active
                    ? 'border-indigo-700 bg-indigo-50 text-indigo-950 dark:border-amber-400 dark:bg-slate-800 dark:text-amber-300'
                    : 'border-stone-300 bg-stone-50 text-slate-900 hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                }`}
              >
                <span className="block text-base font-bold">{s.name}</span>
              </button>
            );
          })}
        </div>

        {/* Simple Volume Control */}
        <div className="mt-6 flex items-center gap-4 border-t border-stone-200 pt-5 dark:border-slate-800">
          <label
            htmlFor="radio-volume"
            className="text-base sm:text-lg font-bold text-slate-900 dark:text-white whitespace-nowrap"
          >
            Volumen: {Math.round(volume * 100)}%
          </label>
          <input
            id="radio-volume"
            type="range"
            min="0.1"
            max="1"
            step="0.1"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="h-4 w-full max-w-md cursor-pointer accent-indigo-700 dark:accent-amber-400"
          />
        </div>
      </section>

      {/* Readable Daily Articles */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <BookOpen className="h-7 w-7 text-indigo-700 dark:text-amber-400" />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Lecturas Claras del Día
          </h2>
        </div>

        <div className="space-y-5">
          {DAILY_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="rounded-3xl border border-stone-300 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="text-base font-semibold text-indigo-800 dark:text-amber-300">
                {article.category} <span aria-hidden="true">·</span>{' '}
                {article.readTime}
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                {article.title}
              </h3>
              <p className="mt-4 text-xl leading-relaxed text-slate-800 dark:text-slate-200">
                {article.body}
              </p>

              {voiceEnabled && (
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() =>
                      onSpeak(`${article.title}. ${article.body}`)
                    }
                    className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl bg-blue-800 px-5 text-base font-bold text-white hover:bg-blue-900 dark:bg-amber-400 dark:text-slate-950"
                  >
                    <Volume2 className="h-5 w-5" />
                    <span>Escuchar este artículo</span>
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
