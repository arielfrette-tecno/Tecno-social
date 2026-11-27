import React, { useState } from 'react';
import {
  CalendarCheck,
  Check,
  Heart,
  Image as ImageIcon,
  MapPin,
  MessageSquarePlus,
  Plus,
  Send,
  Users,
  Volume2,
} from 'lucide-react';
import { AlbumPhoto, SocialEvent, SocialPost } from '../../types';

interface SocialLifeAppProps {
  userName: string;
  posts: SocialPost[];
  events: SocialEvent[];
  albumPhotos: AlbumPhoto[];
  onAddPost: (post: SocialPost) => void;
  onToggleLike: (postId: string) => void;
  onAddReply: (postId: string, text: string) => void;
  onToggleJoinEvent: (eventId: string) => void;
  onAddEvent: (event: SocialEvent) => void;
  onSpeak: (text: string) => void;
  voiceEnabled: boolean;
}

type SocialTab = 'wall' | 'events';

export const SocialLifeApp: React.FC<SocialLifeAppProps> = ({
  userName,
  posts,
  events,
  albumPhotos,
  onAddPost,
  onToggleLike,
  onAddReply,
  onToggleJoinEvent,
  onAddEvent,
  onSpeak,
  voiceEnabled,
}) => {
  const [tab, setTab] = useState<SocialTab>('wall');
  const [postText, setPostText] = useState('');
  const [selectedPhotoUrl, setSelectedPhotoUrl] = useState<string>('');
  const [showPhotoPicker, setShowPhotoPicker] = useState(false);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  // New Event Form State
  const [showNewEvent, setShowNewEvent] = useState(false);
  const [evTitle, setEvTitle] = useState('');
  const [evDate, setEvDate] = useState('');
  const [evTime, setEvTime] = useState('');
  const [evLocation, setEvLocation] = useState('');
  const [evDesc, setEvDesc] = useState('');

  const handlePublishPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postText.trim() && !selectedPhotoUrl) return;
    onAddPost({
      id: `sp-${Date.now()}`,
      author: userName || 'Elena',
      relation: 'Tú',
      timeLabel: 'Justo ahora',
      text:
        postText.trim() || 'Comparto este bonito recuerdo con todos ustedes.',
      photoUrl: selectedPhotoUrl || undefined,
      liked: false,
      likesCount: 0,
      replies: [],
    });
    setPostText('');
    setSelectedPhotoUrl('');
    setShowPhotoPicker(false);
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evTitle.trim()) return;
    onAddEvent({
      id: `ev-${Date.now()}`,
      title: evTitle.trim(),
      category: 'Encuentro familiar o vecinal',
      dateLabel: evDate.trim() || 'Esta semana',
      timeLabel: evTime.trim() || 'Por la tarde',
      location: evLocation.trim() || 'Por confirmar',
      attendeesCount: 1,
      joined: true,
      description:
        evDesc.trim() || 'Reunión tranquila para conversar y compartir un rato.',
    });
    setEvTitle('');
    setEvDate('');
    setEvTime('');
    setEvLocation('');
    setEvDesc('');
    setShowNewEvent(false);
  };

  const sendReply = (postId: string, customText?: string) => {
    const text = (customText ?? replyDrafts[postId] ?? '').trim();
    if (!text) return;
    onAddReply(postId, text);
    if (!customText) {
      setReplyDrafts((prev) => ({ ...prev, [postId]: '' }));
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Segmented Navigation: Muro vs Actividades */}
      <div
        role="tablist"
        aria-label="Secciones de Vida Social"
        className="mb-7 grid grid-cols-2 gap-2 rounded-2xl bg-stone-200/80 p-1.5 dark:bg-slate-800"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'wall'}
          onClick={() => setTab('wall')}
          className={`flex min-h-[54px] items-center justify-center gap-2.5 rounded-xl px-4 text-base sm:text-xl font-bold transition-colors ${
            tab === 'wall'
              ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-amber-300'
              : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
          }`}
        >
          <Heart className="h-6 w-6 shrink-0" />
          <span>Muro Familiar y Amigos</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'events'}
          onClick={() => setTab('events')}
          className={`flex min-h-[54px] items-center justify-center gap-2.5 rounded-xl px-4 text-base sm:text-xl font-bold transition-colors ${
            tab === 'events'
              ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-amber-300'
              : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
          }`}
        >
          <Users className="h-6 w-6 shrink-0" />
          <span>Actividades y Clubes</span>
        </button>
      </div>

      {tab === 'wall' ? (
        <div className="space-y-6">
          {/* Share a greeting or album photo */}
          <form
            onSubmit={handlePublishPost}
            className="rounded-3xl border border-stone-300 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <label
              htmlFor="social-post-input"
              className="block font-display text-2xl font-bold text-slate-900 dark:text-white mb-3"
            >
              Compartir un saludo con tu familia y amigos
            </label>
            <textarea
              id="social-post-input"
              rows={2}
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              placeholder="¿Cómo estás hoy? Escribe un saludo o invita a tomar un café..."
              className="w-full rounded-2xl border-2 border-stone-300 bg-stone-50 p-4 text-lg sm:text-xl text-slate-900 placeholder:text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />

            {selectedPhotoUrl && (
              <div className="mt-4 flex items-center gap-4 rounded-2xl border border-stone-300 bg-stone-50 p-3 dark:border-slate-700 dark:bg-slate-950">
                <img
                  src={selectedPhotoUrl}
                  alt="Foto seleccionada"
                  referrerPolicy="no-referrer"
                  className="h-20 w-24 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <p className="text-base font-bold text-slate-900 dark:text-white">
                    Foto elegida de tu álbum
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedPhotoUrl('')}
                    className="mt-1 text-base font-bold text-red-700 underline dark:text-red-400"
                  >
                    Quitar esta foto
                  </button>
                </div>
              </div>
            )}

            {showPhotoPicker && (
              <div className="mt-4 rounded-2xl border border-stone-300 bg-stone-50 p-4 dark:border-slate-700 dark:bg-slate-950">
                <p className="mb-3 text-base font-bold text-slate-900 dark:text-white">
                  Elige una foto de tu álbum para compartir (nunca se borrará del
                  álbum):
                </p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {albumPhotos.map((photo) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => {
                        setSelectedPhotoUrl(photo.url);
                        setShowPhotoPicker(false);
                      }}
                      className="overflow-hidden rounded-xl border-2 border-stone-300 hover:border-blue-800 dark:border-slate-700 dark:hover:border-amber-400"
                    >
                      <img
                        src={photo.url}
                        alt={photo.caption}
                        referrerPolicy="no-referrer"
                        className="h-24 w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="submit"
                className="inline-flex min-h-[54px] items-center gap-2 rounded-2xl bg-rose-800 px-6 text-lg font-bold text-white hover:bg-rose-900 transition-colors"
              >
                <Send className="h-5 w-5" />
                <span>Publicar Saludo</span>
              </button>

              {albumPhotos.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowPhotoPicker((prev) => !prev)}
                  className="inline-flex min-h-[54px] items-center gap-2 rounded-2xl border-2 border-stone-300 bg-white px-5 text-lg font-bold text-slate-900 hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <ImageIcon className="h-5 w-5" />
                  <span>
                    {showPhotoPicker
                      ? 'Cerrar fotos'
                      : 'Añadir Foto del Álbum'}
                  </span>
                </button>
              )}
            </div>
          </form>

          {/* Feed Cards */}
          {posts.map((post) => (
            <article
              key={post.id}
              className="overflow-hidden rounded-3xl border border-stone-300 bg-white dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                      {post.author}
                    </h2>
                    <p className="text-base font-medium text-slate-600 dark:text-slate-300">
                      {post.relation} <span aria-hidden="true">·</span>{' '}
                      {post.timeLabel}
                    </p>
                  </div>

                  {voiceEnabled && (
                    <button
                      type="button"
                      onClick={() =>
                        onSpeak(
                          `${post.author}, ${post.relation}, escribió: ${post.text}`
                        )
                      }
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    >
                      <Volume2 className="h-5 w-5" />
                      <span>Escuchar</span>
                    </button>
                  )}
                </div>

                <p className="mt-4 text-xl sm:text-2xl leading-relaxed text-slate-900 dark:text-slate-100">
                  {post.text}
                </p>

                {post.photoUrl && !brokenImages[post.id] && (
                  <div className="mt-5 overflow-hidden rounded-2xl border border-stone-200 dark:border-slate-800">
                    <img
                      src={post.photoUrl}
                      alt={`Foto compartida por ${post.author}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({
                          ...prev,
                          [post.id]: true,
                        }))
                      }
                      className="max-h-[420px] w-full object-cover"
                    />
                  </div>
                )}

                {/* Warm Action Buttons */}
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-stone-200 pt-5 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onToggleLike(post.id)}
                    className={`inline-flex min-h-[54px] items-center gap-2.5 rounded-2xl px-5 text-lg font-bold transition-colors ${
                      post.liked
                        ? 'bg-rose-800 text-white hover:bg-rose-900'
                        : 'border-2 border-stone-300 bg-stone-50 text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white'
                    }`}
                  >
                    <Heart
                      className={`h-6 w-6 ${post.liked ? 'fill-current' : ''}`}
                    />
                    <span>
                      {post.liked ? 'Te alegra' : 'Me alegra'}{' '}
                      <span className="tabular-nums">
                        ({post.likesCount})
                      </span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      sendReply(post.id, '¡Qué alegría saber de ustedes!')
                    }
                    className="inline-flex min-h-[54px] items-center gap-2 rounded-2xl border border-stone-300 bg-stone-50 px-5 text-base sm:text-lg font-semibold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <MessageSquarePlus className="h-5 w-5" />
                    <span>Saludo rápido: “¡Qué alegría!”</span>
                  </button>
                </div>

                {/* Replies list */}
                {post.replies.length > 0 && (
                  <div className="mt-5 space-y-3 border-t border-stone-200 pt-4 dark:border-slate-800">
                    {post.replies.map((reply) => (
                      <div
                        key={reply.id}
                        className="rounded-2xl bg-stone-50 p-4 dark:bg-slate-950"
                      >
                        <p className="text-base font-bold text-slate-900 dark:text-white">
                          {reply.author}{' '}
                          <span className="font-normal text-slate-500 dark:text-slate-400">
                            · {reply.timeLabel}
                          </span>
                        </p>
                        <p className="mt-1 text-lg text-slate-800 dark:text-slate-200">
                          {reply.text}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Custom Reply Input */}
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <input
                    type="text"
                    value={replyDrafts[post.id] || ''}
                    onChange={(e) =>
                      setReplyDrafts((prev) => ({
                        ...prev,
                        [post.id]: e.target.value,
                      }))
                    }
                    placeholder={`Responder a ${post.author}...`}
                    className="min-h-[52px] flex-1 rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => sendReply(post.id)}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-blue-800 px-5 text-base font-bold text-white hover:bg-blue-900 dark:bg-amber-400 dark:text-slate-950"
                  >
                    <Send className="h-5 w-5" />
                    <span>Enviar Respuesta</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-col gap-4 rounded-3xl border border-stone-300 bg-white p-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Encuentros y clubes del barrio
              </h2>
              <p className="mt-1 text-base sm:text-lg text-slate-600 dark:text-slate-300">
                Apúntate con un solo toque a caminatas, juegos o charlas.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowNewEvent((prev) => !prev)}
              className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 text-lg font-bold text-white hover:bg-slate-800 dark:bg-amber-400 dark:text-slate-950 shrink-0"
            >
              <Plus className="h-6 w-6" />
              <span>
                {showNewEvent ? 'Cerrar formulario' : 'Proponer Encuentro'}
              </span>
            </button>
          </div>

          {showNewEvent && (
            <form
              onSubmit={handleCreateEvent}
              className="rounded-3xl border border-stone-300 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4"
            >
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Crear una reunión o invitación
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                    Nombre de la actividad
                  </label>
                  <input
                    type="text"
                    required
                    value={evTitle}
                    onChange={(e) => setEvTitle(e.target.value)}
                    placeholder="Ej. Merienda y fotos en casa"
                    className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                    Lugar
                  </label>
                  <input
                    type="text"
                    value={evLocation}
                    onChange={(e) => setEvLocation(e.target.value)}
                    placeholder="Ej. Mi casa / Cafetería Sol"
                    className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                    Día
                  </label>
                  <input
                    type="text"
                    value={evDate}
                    onChange={(e) => setEvDate(e.target.value)}
                    placeholder="Ej. Domingo 29"
                    className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                    Hora
                  </label>
                  <input
                    type="text"
                    value={evTime}
                    onChange={(e) => setEvTime(e.target.value)}
                    placeholder="Ej. 17:30 de la tarde"
                    className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                  Descripción breve
                </label>
                <input
                  type="text"
                  value={evDesc}
                  onChange={(e) => setEvDesc(e.target.value)}
                  placeholder="Ej. Traer ganas de conversar y pasar un buen rato"
                  className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="min-h-[54px] rounded-2xl bg-emerald-700 px-6 text-lg font-bold text-white hover:bg-emerald-800"
                >
                  Guardar Encuentro
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewEvent(false)}
                  className="min-h-[54px] rounded-2xl border border-stone-300 bg-white px-6 text-lg font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}

          <div className="space-y-5">
            {events.map((ev) => (
              <article
                key={ev.id}
                className={`rounded-3xl border p-6 sm:p-8 ${
                  ev.joined
                    ? 'border-2 border-emerald-700 bg-emerald-50/50 dark:border-emerald-500 dark:bg-emerald-950/20'
                    : 'border-stone-300 bg-white dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <p className="text-base font-bold text-slate-600 dark:text-slate-300">
                  {ev.category} <span aria-hidden="true">·</span> {ev.dateLabel}{' '}
                  <span aria-hidden="true">·</span> {ev.timeLabel}
                </p>

                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  {ev.title}
                </h3>

                <p className="mt-3 flex items-center gap-2 text-lg font-semibold text-slate-800 dark:text-slate-200">
                  <MapPin className="h-5 w-5 text-rose-700 dark:text-amber-400 shrink-0" />
                  <span>{ev.location}</span>
                </p>

                <p className="mt-3 text-lg sm:text-xl leading-relaxed text-slate-700 dark:text-slate-300">
                  {ev.description}
                </p>

                <p className="mt-3 text-base font-bold text-slate-700 dark:text-slate-300">
                  <span className="tabular-nums">{ev.attendeesCount}</span>{' '}
                  personas confirmadas
                  {ev.joined && ' (incluyéndote a ti)'}
                </p>

                <div className="mt-5 flex flex-wrap gap-3 border-t border-stone-200 pt-5 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onToggleJoinEvent(ev.id)}
                    className={`inline-flex min-h-[58px] items-center gap-2.5 rounded-2xl px-6 text-lg font-bold transition-colors ${
                      ev.joined
                        ? 'border-2 border-emerald-700 bg-white text-emerald-900 hover:bg-emerald-100 dark:bg-slate-900 dark:text-emerald-300'
                        : 'bg-emerald-700 text-white hover:bg-emerald-800'
                    }`}
                  >
                    {ev.joined ? (
                      <>
                        <Check className="h-6 w-6" />
                        <span>Confirmado: Voy a ir</span>
                      </>
                    ) : (
                      <>
                        <CalendarCheck className="h-6 w-6" />
                        <span>Me apunto · Quiero ir</span>
                      </>
                    )}
                  </button>

                  {voiceEnabled && (
                    <button
                      type="button"
                      onClick={() =>
                        onSpeak(
                          `${ev.title}. ${ev.dateLabel} a las ${ev.timeLabel}, en ${ev.location}. ${ev.description}`
                        )
                      }
                      className="inline-flex min-h-[58px] items-center gap-2 rounded-2xl border border-stone-300 bg-stone-50 px-5 text-base sm:text-lg font-bold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    >
                      <Volume2 className="h-5 w-5" />
                      <span>Escuchar invitación</span>
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
