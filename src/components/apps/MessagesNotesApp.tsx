import React, { useState } from 'react';
import { Check, CheckCheck, Mic, Plus, Trash2, Volume2 } from 'lucide-react';
import { NoteMessage } from '../../types';

interface MessagesNotesAppProps {
  messages: NoteMessage[];
  onAddNote: (note: NoteMessage) => void;
  onMarkRead: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onSpeak: (text: string) => void;
  voiceEnabled: boolean;
}

export const MessagesNotesApp: React.FC<MessagesNotesAppProps> = ({
  messages,
  onAddNote,
  onMarkRead,
  onDeleteNote,
  onSpeak,
  voiceEnabled,
}) => {
  const [newNoteText, setNewNoteText] = useState('');
  const [quickSentToast, setQuickSentToast] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    onAddNote({
      id: `m-${Date.now()}`,
      sender: 'Mi Nota Personal',
      relation: 'Guardado hoy',
      timeLabel: new Date().toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      text: newNoteText.trim(),
      read: true,
    });
    setNewNoteText('');
  };

  const handleDictate = () => {
    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: unknown }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: unknown })
        .webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setQuickSentToast(
        'El dictado por voz no está disponible en este navegador. Puedes escribir abajo con letras grandes.'
      );
      return;
    }

    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const recognition = new (SpeechRecognition as any)();
      recognition.lang = 'es-ES';
      recognition.interimResults = false;
      setIsListening(true);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onresult = (event: any) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        setNewNoteText((prev) => (prev ? `${prev} ${transcript}` : transcript));
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const handleQuickReply = (sender: string, replyText: string) => {
    onAddNote({
      id: `m-${Date.now()}`,
      sender: `Respuesta para ${sender}`,
      relation: 'Enviado con un toque',
      timeLabel: 'Ahora',
      text: replyText,
      read: true,
    });
    setQuickSentToast(`Respuesta "${replyText}" guardada para ${sender}.`);
    setTimeout(() => setQuickSentToast(null), 4000);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      {quickSentToast && (
        <div
          role="status"
          className="mb-6 rounded-2xl border-2 border-emerald-700 bg-emerald-50 p-4 text-lg font-bold text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-100"
        >
          {quickSentToast}
        </div>
      )}

      {/* Write or Dictate a Personal Note */}
      <form
        onSubmit={handleSaveNote}
        className="mb-8 rounded-3xl border border-stone-300 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <label
          htmlFor="new-note-area"
          className="block font-display text-2xl font-bold text-slate-900 dark:text-white mb-3"
        >
          Escribir o dictar una nota nueva
        </label>
        <textarea
          id="new-note-area"
          rows={3}
          value={newNoteText}
          onChange={(e) => setNewNoteText(e.target.value)}
          placeholder="Escribe aquí algo que quieras recordar, o pulsa Dictar con mi voz..."
          className="w-full rounded-2xl border-2 border-stone-300 bg-stone-50 p-4 text-lg sm:text-xl text-slate-900 placeholder:text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="submit"
            className="inline-flex min-h-[54px] items-center gap-2 rounded-2xl bg-teal-700 px-6 text-lg font-bold text-white hover:bg-teal-800 transition-colors"
          >
            <Plus className="h-6 w-6" />
            <span>Guardar Nota</span>
          </button>

          <button
            type="button"
            onClick={handleDictate}
            className={`inline-flex min-h-[54px] items-center gap-2 rounded-2xl border-2 px-5 text-lg font-bold transition-colors ${
              isListening
                ? 'border-red-700 bg-red-700 text-white'
                : 'border-stone-300 bg-white text-slate-900 hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white'
            }`}
          >
            <Mic className="h-6 w-6" />
            <span>
              {isListening ? 'Escuchando tu voz...' : 'Dictar con mi voz'}
            </span>
          </button>
        </div>
      </form>

      {/* Messages List */}
      <div className="space-y-5">
        {messages.map((msg) => (
          <article
            key={msg.id}
            className={`rounded-3xl border p-6 transition-colors ${
              msg.read
                ? 'border-stone-300 bg-white dark:border-slate-800 dark:bg-slate-900'
                : 'border-2 border-teal-700 bg-teal-50/40 dark:border-amber-400 dark:bg-slate-900'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {msg.sender}
                </h2>
                <p className="text-base font-medium text-slate-600 dark:text-slate-300">
                  {msg.relation} <span aria-hidden="true">·</span>{' '}
                  {msg.timeLabel}
                  {!msg.read && (
                    <>
                      {' '}
                      <span aria-hidden="true">·</span>{' '}
                      <strong className="text-teal-800 dark:text-amber-300">
                        Mensaje nuevo
                      </strong>
                    </>
                  )}
                </p>
              </div>

              {!msg.read && (
                <button
                  type="button"
                  onClick={() => onMarkRead(msg.id)}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-teal-700 px-4 text-base font-bold text-white hover:bg-teal-800"
                >
                  <Check className="h-5 w-5" />
                  <span>Marcar como leído</span>
                </button>
              )}
            </div>

            <p className="mt-4 text-xl sm:text-2xl leading-relaxed text-slate-900 dark:text-slate-100">
              {msg.text}
            </p>

            {/* Quick Reply & Voice Actions */}
            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-stone-200 pt-4 dark:border-slate-800">
              {voiceEnabled && (
                <button
                  type="button"
                  onClick={() => onSpeak(`${msg.sender} dice: ${msg.text}`)}
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-blue-800 px-5 text-base font-bold text-white hover:bg-blue-900 dark:bg-amber-400 dark:text-slate-950"
                >
                  <Volume2 className="h-5 w-5" />
                  <span>Escuchar mensaje</span>
                </button>
              )}

              {msg.sender !== 'Mi Nota Personal' &&
                !msg.sender.startsWith('Respuesta') && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        handleQuickReply(msg.sender, '¡Gracias, estoy bien!')
                      }
                      className="inline-flex min-h-[50px] items-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-4 text-base font-semibold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    >
                      <CheckCheck className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
                      <span>Responder: Estoy bien</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleQuickReply(msg.sender, 'Llámame cuando puedas.')
                      }
                      className="inline-flex min-h-[50px] items-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-4 text-base font-semibold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    >
                      <span>Responder: Llámame</span>
                    </button>
                  </>
                )}

              <button
                type="button"
                onClick={() => onDeleteNote(msg.id)}
                className="ml-auto inline-flex min-h-[48px] items-center gap-1.5 rounded-xl px-3 text-base font-semibold text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/50"
              >
                <Trash2 className="h-5 w-5" />
                <span>Borrar</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
