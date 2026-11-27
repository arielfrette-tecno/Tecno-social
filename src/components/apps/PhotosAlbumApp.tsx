import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Lock,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Unlock,
  Upload,
  Volume2,
} from 'lucide-react';
import { AlbumPhoto } from '../../types';

interface PhotosAlbumAppProps {
  photos: AlbumPhoto[];
  trashedPhotos: AlbumPhoto[];
  onAddPhoto: (photo: AlbumPhoto) => void;
  onMoveToTrash: (id: string) => void;
  onRestorePhoto: (id: string) => void;
  onPermanentDelete: (id: string) => void;
  onSpeak: (text: string) => void;
  voiceEnabled: boolean;
}

export const PhotosAlbumApp: React.FC<PhotosAlbumAppProps> = ({
  photos,
  trashedPhotos,
  onAddPhoto,
  onMoveToTrash,
  onRestorePhoto,
  onPermanentDelete,
  onSpeak,
  voiceEnabled,
}) => {
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [brokenMap, setBrokenMap] = useState<Record<string, boolean>>({});

  // Multi-layer accidental-deletion protection:
  // 1) Locked by default so delete buttons never appear accidentally
  const [protectionLocked, setProtectionLocked] = useState(true);
  // 2) View toggle between main album and Safe Trash recovery folder
  const [viewingTrash, setViewingTrash] = useState(false);
  // 3) Preview confirmation modal before moving a photo to Safe Trash
  const [confirmTrashTarget, setConfirmTrashTarget] =
    useState<AlbumPhoto | null>(null);
  // 4) Extra confirmation before permanently deleting from Safe Trash
  const [confirmPermanentTarget, setConfirmPermanentTarget] =
    useState<AlbumPhoto | null>(null);

  useEffect(() => {
    if (index >= photos.length && photos.length > 0) {
      setIndex(photos.length - 1);
    }
  }, [photos.length, index]);

  useEffect(() => {
    if (!autoPlay || photos.length <= 1 || viewingTrash) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % photos.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoPlay, photos.length, viewingTrash]);

  const current = photos[index] || photos[0];

  const handlePrev = () => {
    setAutoPlay(false);
    setIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    setAutoPlay(false);
    setIndex((prev) => (prev + 1) % photos.length);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const cleanName = file.name
          .replace(/\.[^.]+$/, '')
          .replace(/[_-]+/g, ' ');
        onAddPhoto({
          id: `p-${Date.now()}`,
          url: reader.result,
          caption: cleanName || 'Foto familiar agregada desde este equipo.',
          dateLabel: new Date().toLocaleDateString('es-ES', {
            month: 'long',
            year: 'numeric',
          }),
        });
        setViewingTrash(false);
        setIndex(photos.length);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      {/* Safety & Protection Shield Bar */}
      <section className="flex flex-col gap-4 rounded-3xl border border-stone-300 bg-white p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <ShieldCheck className="h-8 w-8 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {protectionLocked
                ? 'Álbum Protegido: no se puede borrar ninguna foto por error'
                : 'Edición desbloqueada: las fotos quitadas van a la Papelera Segura'}
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300">
              {trashedPhotos.length > 0
                ? `Tienes ${trashedPhotos.length} foto${
                    trashedPhotos.length > 1 ? 's' : ''
                  } guardada${
                    trashedPhotos.length > 1 ? 's' : ''
                  } en la Papelera Segura por si quieres recuperarla.`
                : 'Todas tus fotos están a salvo. Si quitas alguna, podrás recuperarla en un toque.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setProtectionLocked((prev) => !prev)}
            className={`inline-flex min-h-[50px] items-center gap-2 rounded-xl px-4 text-base font-bold transition-colors whitespace-nowrap ${
              protectionLocked
                ? 'border-2 border-emerald-700 bg-emerald-50 text-emerald-950 hover:bg-emerald-100 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-200'
                : 'bg-amber-700 text-white hover:bg-amber-800'
            }`}
          >
            {protectionLocked ? (
              <>
                <Lock className="h-5 w-5" />
                <span>Desbloquear Edición</span>
              </>
            ) : (
              <>
                <Unlock className="h-5 w-5" />
                <span>Activar Candado</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setViewingTrash((prev) => !prev)}
            className={`inline-flex min-h-[50px] items-center gap-2 rounded-xl border px-4 text-base font-bold transition-colors whitespace-nowrap ${
              viewingTrash
                ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-400 dark:text-slate-950'
                : 'border-stone-300 bg-stone-50 text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white'
            }`}
          >
            <RotateCcw className="h-5 w-5" />
            <span>
              {viewingTrash
                ? 'Volver al Álbum'
                : `Papelera Segura (${trashedPhotos.length})`}
            </span>
          </button>
        </div>
      </section>

      {viewingTrash ? (
        /* Safe Trash Recovery View */
        <section className="rounded-3xl border border-stone-300 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Papelera Segura de Fotos
          </h2>
          <p className="mt-2 text-lg text-slate-600 dark:text-slate-300">
            Las fotos que quitas del álbum esperan aquí para que nunca pierdas
            un recuerdo por accidente.
          </p>

          {trashedPhotos.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-stone-200 bg-stone-50 p-8 text-center dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xl font-semibold text-slate-700 dark:text-slate-200">
                La Papelera Segura está vacía. Todas tus fotos están en el álbum
                principal.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {trashedPhotos.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-stone-300 bg-stone-50 dark:border-slate-700 dark:bg-slate-950"
                >
                  <img
                    src={item.url}
                    alt={item.caption}
                    referrerPolicy="no-referrer"
                    className="h-56 w-full object-cover"
                  />
                  <div className="p-5">
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                      {item.dateLabel}
                      {item.deletedAt && ` · Quitada el ${item.deletedAt}`}
                    </p>
                    <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                      {item.caption}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => onRestorePhoto(item.id)}
                        className="inline-flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 text-lg font-bold text-white hover:bg-emerald-800"
                      >
                        <RotateCcw className="h-5 w-5" />
                        <span>Recuperar Foto</span>
                      </button>
                      {!protectionLocked && (
                        <button
                          type="button"
                          onClick={() => setConfirmPermanentTarget(item)}
                          className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl border border-red-300 px-4 text-base font-bold text-red-700 hover:bg-red-50 dark:border-red-800 dark:text-red-400"
                        >
                          <Trash2 className="h-5 w-5" />
                          <span>Borrar para siempre</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      ) : !current ? (
        <div className="rounded-3xl border border-stone-300 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xl font-bold text-slate-800 dark:text-white">
            No hay fotos en el álbum principal ahora mismo.
          </p>
          <p className="mt-2 text-lg text-slate-600 dark:text-slate-300">
            Puedes subir una foto nueva o revisar la Papelera Segura arriba para
            recuperarlas.
          </p>
        </div>
      ) : (
        /* Main Photo Card */
        <div className="overflow-hidden rounded-3xl border border-stone-300 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="relative aspect-[4/3] w-full bg-stone-100 dark:bg-slate-950">
            {!brokenMap[current.id] ? (
              <img
                src={current.url}
                alt={current.caption}
                referrerPolicy="no-referrer"
                onError={() =>
                  setBrokenMap((prev) => ({ ...prev, [current.id]: true }))
                }
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-slate-600 dark:text-slate-300">
                <ImageIcon className="h-16 w-16" />
                <p className="text-xl font-bold">{current.caption}</p>
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8">
            <p className="text-base font-semibold text-slate-600 dark:text-slate-400">
              Foto{' '}
              <span className="tabular-nums font-bold">
                {index + 1} de {photos.length}
              </span>{' '}
              <span aria-hidden="true">·</span> {current.dateLabel}
            </p>
            <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-snug">
              {current.caption}
            </p>

            {/* Giant Navigation Controls */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handlePrev}
                className="flex min-h-[64px] items-center justify-center gap-3 rounded-2xl border-2 border-stone-300 bg-stone-50 px-6 text-xl font-bold text-slate-900 hover:bg-stone-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
              >
                <ChevronLeft className="h-7 w-7" />
                <span>Foto Anterior</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="flex min-h-[64px] items-center justify-center gap-3 rounded-2xl bg-amber-700 px-6 text-xl font-bold text-white hover:bg-amber-800 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
              >
                <span>Foto Siguiente</span>
                <ChevronRight className="h-7 w-7" />
              </button>
            </div>

            {/* Secondary Utility Controls */}
            <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-stone-200 pt-5 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setAutoPlay((prev) => !prev)}
                className={`inline-flex min-h-[52px] items-center gap-2 rounded-xl px-5 text-base font-bold transition-colors ${
                  autoPlay
                    ? 'bg-emerald-700 text-white'
                    : 'border border-stone-300 bg-white text-slate-900 hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white'
                }`}
              >
                {autoPlay ? (
                  <>
                    <Pause className="h-5 w-5" />
                    <span>Pausar Presentación</span>
                  </>
                ) : (
                  <>
                    <Play className="h-5 w-5" />
                    <span>Ver en Presentación</span>
                  </>
                )}
              </button>

              {voiceEnabled && (
                <button
                  type="button"
                  onClick={() =>
                    onSpeak(`${current.dateLabel}. ${current.caption}`)
                  }
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 text-base font-bold text-slate-900 hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <Volume2 className="h-5 w-5" />
                  <span>Escuchar descripción</span>
                </button>
              )}

              <label className="inline-flex min-h-[52px] cursor-pointer items-center gap-2 rounded-xl bg-slate-900 px-5 text-base font-bold text-white hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600">
                <Upload className="h-5 w-5" />
                <span>Subir Foto</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="sr-only"
                />
              </label>

              {!protectionLocked && (
                <button
                  type="button"
                  onClick={() => setConfirmTrashTarget(current)}
                  className="ml-auto inline-flex min-h-[52px] items-center gap-2 rounded-xl border-2 border-red-300 bg-red-50 px-5 text-base font-bold text-red-800 hover:bg-red-100 dark:border-red-700 dark:bg-red-950/40 dark:text-red-200"
                >
                  <Trash2 className="h-5 w-5" />
                  <span>Quitar Foto</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal 1: Move to Safe Trash (recoverable) */}
      {confirmTrashTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-3xl border-2 border-amber-600 bg-white p-6 sm:p-8 shadow-2xl dark:bg-slate-900">
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              ¿Mover esta foto a la Papelera Segura?
            </h3>
            <p className="mt-2 text-lg text-slate-700 dark:text-slate-300">
              No se perderá: podrás recuperarla cuando quieras desde{' '}
              <strong>Papelera Segura</strong>.
            </p>
            <img
              src={confirmTrashTarget.url}
              alt={confirmTrashTarget.caption}
              referrerPolicy="no-referrer"
              className="mt-4 h-48 w-full rounded-2xl object-cover border border-stone-300"
            />
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setConfirmTrashTarget(null)}
                className="min-h-[58px] rounded-2xl bg-blue-800 px-5 text-lg font-bold text-white hover:bg-blue-900"
              >
                No, mantener foto
              </button>
              <button
                type="button"
                onClick={() => {
                  onMoveToTrash(confirmTrashTarget.id);
                  setConfirmTrashTarget(null);
                }}
                className="min-h-[58px] rounded-2xl border-2 border-red-700 bg-red-50 px-5 text-lg font-bold text-red-900 hover:bg-red-100 dark:bg-red-950/40 dark:text-red-200"
              >
                Sí, mover a Papelera
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal 2: Permanent Delete from Safe Trash */}
      {confirmPermanentTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-3xl border-2 border-red-700 bg-white p-6 sm:p-8 shadow-2xl dark:bg-slate-900">
            <h3 className="font-display text-2xl font-bold text-red-900 dark:text-red-200">
              Confirmación final: ¿Borrar para siempre?
            </h3>
            <p className="mt-2 text-lg text-slate-700 dark:text-slate-300">
              Si continúas, esta foto ya no podrá recuperarse de la Papelera
              Segura.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setConfirmPermanentTarget(null)}
                className="min-h-[58px] rounded-2xl bg-emerald-700 px-5 text-lg font-bold text-white hover:bg-emerald-800"
              >
                Cancelar, no borrar
              </button>
              <button
                type="button"
                onClick={() => {
                  onPermanentDelete(confirmPermanentTarget.id);
                  setConfirmPermanentTarget(null);
                }}
                className="min-h-[58px] rounded-2xl bg-red-700 px-5 text-lg font-bold text-white hover:bg-red-800"
              >
                Sí, borrar para siempre
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
