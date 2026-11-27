import React, { useState } from 'react';
import { AlertTriangle, Check, Edit3, PhoneCall, X } from 'lucide-react';
import { EmergencyProfile } from '../types';

interface EmergencyModalProps {
  profile: EmergencyProfile;
  onUpdateProfile: (next: EmergencyProfile) => void;
  onClose: () => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({
  profile,
  onUpdateProfile,
  onClose,
}) => {
  const [confirmStep, setConfirmStep] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<EmergencyProfile>(profile);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(draft);
    setEditing(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-title"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border-2 border-red-700 bg-white p-6 sm:p-8 shadow-2xl dark:border-red-500 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-4 border-b border-stone-200 pb-4 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-8 w-8 text-red-700 dark:text-red-400 shrink-0" />
            <h2
              id="emergency-title"
              className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white"
            >
              Emergencia y Ficha Médica
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-stone-300 text-slate-700 hover:bg-stone-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label="Cerrar emergencia"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {/* 2-Step Emergency Call Action */}
          <div className="rounded-2xl border-2 border-red-300 bg-red-50 p-5 dark:border-red-800 dark:bg-red-950/40">
            <p className="text-lg font-bold text-red-950 dark:text-red-100">
              {profile.emergencyLabel}
            </p>
            <p className="mt-1 text-base text-red-900 dark:text-red-200">
              Teléfono configurado:{' '}
              <strong className="tabular-nums">{profile.emergencyPhone}</strong>
            </p>

            {!confirmStep ? (
              <button
                type="button"
                onClick={() => setConfirmStep(true)}
                className="mt-4 flex min-h-[64px] w-full items-center justify-center gap-3 rounded-2xl bg-red-700 px-6 text-xl font-bold text-white hover:bg-red-800"
              >
                <PhoneCall className="h-7 w-7" />
                <span>Necesito Ayuda / Llamar Ahora</span>
              </button>
            ) : (
              <div className="mt-4 space-y-3">
                <p className="text-base font-bold text-red-950 dark:text-red-100">
                  ¿Confirmas que deseas realizar la llamada al{' '}
                  {profile.emergencyPhone}?
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={`tel:${profile.emergencyPhone.replace(/\s+/g, '')}`}
                    className="flex min-h-[60px] items-center justify-center gap-2 rounded-2xl bg-red-700 px-5 text-lg font-bold text-white hover:bg-red-800"
                  >
                    <PhoneCall className="h-6 w-6" />
                    <span>Sí, Llamar al {profile.emergencyPhone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmStep(false)}
                    className="flex min-h-[60px] items-center justify-center rounded-2xl border-2 border-stone-400 bg-white px-5 text-lg font-bold text-slate-900 hover:bg-stone-100 dark:bg-slate-800 dark:text-white"
                  >
                    No, cancelar
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Medical Info Card */}
          {!editing ? (
            <div className="rounded-2xl border border-stone-300 bg-stone-50 p-5 dark:border-slate-700 dark:bg-slate-950">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Datos importantes para el médico
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setDraft(profile);
                    setEditing(true);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-stone-300 bg-white px-3.5 text-sm font-bold text-slate-900 hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <Edit3 className="h-4 w-4" />
                  <span>Editar</span>
                </button>
              </div>
              <dl className="space-y-3 text-base sm:text-lg">
                <div>
                  <dt className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                    Grupo sanguíneo
                  </dt>
                  <dd className="font-bold text-slate-900 dark:text-white">
                    {profile.bloodType}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                    Alergias
                  </dt>
                  <dd className="font-bold text-slate-900 dark:text-white">
                    {profile.allergies || 'Ninguna registrada'}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                    Dirección de casa
                  </dt>
                  <dd className="font-bold text-slate-900 dark:text-white">
                    {profile.address}
                  </dd>
                </div>
              </dl>
            </div>
          ) : (
            <form
              onSubmit={handleSave}
              className="space-y-4 rounded-2xl border border-stone-300 bg-stone-50 p-5 dark:border-slate-700 dark:bg-slate-950"
            >
              <div>
                <label className="block text-base font-bold text-slate-900 dark:text-white mb-1">
                  Teléfono de emergencia
                </label>
                <input
                  type="text"
                  value={draft.emergencyPhone}
                  onChange={(e) =>
                    setDraft({ ...draft, emergencyPhone: e.target.value })
                  }
                  className="min-h-[48px] w-full rounded-xl border border-stone-300 bg-white px-3 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-base font-bold text-slate-900 dark:text-white mb-1">
                  Grupo sanguíneo
                </label>
                <input
                  type="text"
                  value={draft.bloodType}
                  onChange={(e) =>
                    setDraft({ ...draft, bloodType: e.target.value })
                  }
                  className="min-h-[48px] w-full rounded-xl border border-stone-300 bg-white px-3 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-base font-bold text-slate-900 dark:text-white mb-1">
                  Alergias
                </label>
                <input
                  type="text"
                  value={draft.allergies}
                  onChange={(e) =>
                    setDraft({ ...draft, allergies: e.target.value })
                  }
                  className="min-h-[48px] w-full rounded-xl border border-stone-300 bg-white px-3 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-base font-bold text-slate-900 dark:text-white mb-1">
                  Dirección
                </label>
                <input
                  type="text"
                  value={draft.address}
                  onChange={(e) =>
                    setDraft({ ...draft, address: e.target.value })
                  }
                  className="min-h-[48px] w-full rounded-xl border border-stone-300 bg-white px-3 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-700 font-bold text-white hover:bg-emerald-800"
                >
                  <Check className="h-5 w-5" />
                  <span>Guardar Datos</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="min-h-[52px] rounded-xl border border-stone-300 bg-white px-5 font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
