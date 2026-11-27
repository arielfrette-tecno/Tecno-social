import React, { useMemo, useState } from 'react';
import {
  BookUser,
  MessageCircle,
  Phone,
  Plus,
  Search,
  Smartphone,
  Star,
  Trash2,
  Upload,
  User,
  Volume2,
} from 'lucide-react';
import { Contact } from '../../types';
import { parseVCardFile } from '../../utils/vcfParser';

interface FamilyContactsAppProps {
  contacts: Contact[];
  onAddContact: (contact: Contact) => void;
  onImportContacts: (newContacts: Contact[]) => number;
  onToggleFavorite: (id: string) => void;
  onDeleteContact: (id: string) => void;
  onSpeak: (text: string) => void;
  voiceEnabled: boolean;
}

type ContactTab = 'favorites' | 'all';

export const FamilyContactsApp: React.FC<FamilyContactsAppProps> = ({
  contacts,
  onAddContact,
  onImportContacts,
  onToggleFavorite,
  onDeleteContact,
  onSpeak,
  voiceEnabled,
}) => {
  const [tab, setTab] = useState<ContactTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [importNotice, setImportNotice] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [phone, setPhone] = useState('');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const contactPickerSupported =
    typeof navigator !== 'undefined' &&
    'contacts' in navigator &&
    typeof (navigator as unknown as { contacts?: { select?: unknown } })
      .contacts?.select === 'function';

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    onAddContact({
      id: `c-${Date.now()}`,
      name: name.trim(),
      relation: relation.trim() || 'Familiar',
      phone: phone.trim(),
      isFavorite: true,
    });
    setName('');
    setRelation('');
    setPhone('');
    setShowAdd(false);
  };

  const handleNativePhonePicker = async () => {
    try {
      const navContacts = (
        navigator as unknown as {
          contacts: {
            select: (
              props: string[],
              opts: { multiple: boolean }
            ) => Promise<Array<{ name?: string[]; tel?: string[] }>>;
          };
        }
      ).contacts;

      const selected = await navContacts.select(['name', 'tel'], {
        multiple: true,
      });

      const mapped: Contact[] = [];
      selected.forEach((item, idx) => {
        const contactName = item.name?.[0]?.trim();
        const contactTel = item.tel?.[0]?.trim();
        if (contactName && contactTel) {
          mapped.push({
            id: `mob-${Date.now()}-${idx}`,
            name: contactName,
            relation: 'Agenda del celular',
            phone: contactTel,
            isFavorite: false,
          });
        }
      });

      if (mapped.length === 0) {
        setImportNotice(
          'No se seleccionaron contactos con número de teléfono.'
        );
        return;
      }

      const addedCount = onImportContacts(mapped);
      setImportNotice(
        addedCount > 0
          ? `¡Listo! Se importaron ${addedCount} contacto${
              addedCount > 1 ? 's' : ''
            } desde tu celular.`
          : 'Esos contactos ya estaban guardados en tu lista.'
      );
      setTab('all');
    } catch {
      setImportNotice(
        'Tu navegador o dispositivo canceló la selección o no permite leer la agenda directa. Usa la opción de archivo (.vcf) debajo.'
      );
    }
  };

  const handleVcfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const parsed = parseVCardFile(reader.result);
        if (parsed.length === 0) {
          setImportNotice(
            'No encontramos números de teléfono válidos en ese archivo.'
          );
          return;
        }
        const addedCount = onImportContacts(parsed);
        setImportNotice(
          addedCount > 0
            ? `¡Perfecto! Se importaron ${addedCount} contacto${
                addedCount > 1 ? 's' : ''
              } del archivo.`
            : 'Todos los contactos de ese archivo ya estaban en tu lista.'
        );
        setTab('all');
        setShowImport(false);
      }
    };
    reader.readAsText(file);
  };

  const filteredContacts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = contacts.filter((c) => {
      if (tab === 'favorites' && !c.isFavorite) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.relation.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q)
      );
    });

    // Sort favorites first, then alphabetically
    return [...list].sort((a, b) => {
      if (Boolean(a.isFavorite) !== Boolean(b.isFavorite)) {
        return a.isFavorite ? -1 : 1;
      }
      return a.name.localeCompare(b.name, 'es');
    });
  }, [contacts, tab, searchQuery]);

  const favoritesCount = contacts.filter((c) => c.isFavorite).length;

  const sanitizeDigits = (raw: string) => raw.replace(/[^+\d]/g, '');
  const sanitizeWhatsApp = (raw: string) => raw.replace(/[^\d]/g, '');

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      {/* Top Action Row */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-lg sm:text-xl text-slate-700 dark:text-slate-200">
          Toca <strong>Llamar</strong> o <strong>WhatsApp</strong>. Puedes traer
          los contactos de tu celular o fijar favoritos arriba.
        </p>

        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setShowImport((prev) => !prev);
              setShowAdd(false);
            }}
            className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl border-2 border-blue-800 bg-white px-5 text-base sm:text-lg font-bold text-blue-900 hover:bg-blue-50 dark:border-amber-400 dark:bg-slate-900 dark:text-amber-300 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <BookUser className="h-6 w-6" />
            <span>
              {showImport ? 'Cerrar importación' : 'Traer Contactos del Celular'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setShowAdd((prev) => !prev);
              setShowImport(false);
            }}
            className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 text-base sm:text-lg font-bold text-white hover:bg-slate-800 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300 whitespace-nowrap"
          >
            <Plus className="h-6 w-6" />
            <span>{showAdd ? 'Cerrar formulario' : 'Agregar Uno Nuevo'}</span>
          </button>
        </div>
      </div>

      {/* Status Notice */}
      {importNotice && (
        <div
          role="status"
          className="rounded-2xl border-2 border-blue-800 bg-blue-50 p-4 text-lg font-bold text-blue-950 dark:border-amber-400 dark:bg-slate-900 dark:text-amber-200"
        >
          {importNotice}
        </div>
      )}

      {/* Import Phone Contacts Panel */}
      {showImport && (
        <section className="rounded-3xl border-2 border-blue-800/40 bg-white p-6 sm:p-8 dark:border-slate-700 dark:bg-slate-900 space-y-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Importar todos los contactos de tu celular
            </h2>
            <p className="mt-2 text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              Por seguridad del teléfono, las aplicaciones web no pueden leer tu
              agenda en secreto; pero puedes traer tus contactos en un toque con
              cualquiera de estas dos opciones:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Option 1: Native Contact Picker API (Android Chrome / Edge) */}
            <div className="flex flex-col justify-between rounded-2xl border border-stone-300 bg-stone-50 p-5 dark:border-slate-700 dark:bg-slate-950">
              <div>
                <div className="flex items-center gap-2.5 font-display text-xl font-bold text-slate-900 dark:text-white">
                  <Smartphone className="h-6 w-6 text-blue-800 dark:text-amber-400" />
                  <span>1. Directo desde Android (Chrome)</span>
                </div>
                <p className="mt-2 text-base text-slate-700 dark:text-slate-300">
                  {contactPickerSupported
                    ? 'Abre la agenda de tu teléfono, elige todos los contactos que quieras y se cargan automáticamente.'
                    : 'Disponible al abrir Tecno Social en Google Chrome desde un celular Android (en PC o iPhone usa la Opción 2).'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleNativePhonePicker}
                disabled={!contactPickerSupported}
                className={`mt-4 inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl px-5 text-base sm:text-lg font-bold transition-colors ${
                  contactPickerSupported
                    ? 'bg-blue-800 text-white hover:bg-blue-900 dark:bg-amber-400 dark:text-slate-950'
                    : 'cursor-not-allowed bg-stone-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                <BookUser className="h-5 w-5" />
                <span>
                  {contactPickerSupported
                    ? 'Elegir Contactos del Celular'
                    : 'Solo disponible en móvil Android'}
                </span>
              </button>
            </div>

            {/* Option 2: Universal vCard (.vcf) import */}
            <div className="flex flex-col justify-between rounded-2xl border border-stone-300 bg-stone-50 p-5 dark:border-slate-700 dark:bg-slate-950">
              <div>
                <div className="flex items-center gap-2.5 font-display text-xl font-bold text-slate-900 dark:text-white">
                  <Upload className="h-6 w-6 text-emerald-700 dark:text-emerald-400" />
                  <span>2. Cargar archivo de agenda (.vcf)</span>
                </div>
                <p className="mt-2 text-base text-slate-700 dark:text-slate-300">
                  Funciona en <strong>cualquier celular, iPhone o PC</strong>. En
                  la app de Contactos del teléfono toca “Exportar / Compartir
                  como .vcf” y cárgalo aquí.
                </p>
              </div>

              <label className="mt-4 inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 text-base sm:text-lg font-bold text-white hover:bg-emerald-800">
                <Upload className="h-5 w-5" />
                <span>Subir Archivo .vcf</span>
                <input
                  type="file"
                  accept=".vcf,text/vcard,text/x-vcard"
                  onChange={handleVcfUpload}
                  className="sr-only"
                />
              </label>
            </div>
          </div>
        </section>
      )}

      {/* Manual Add Contact Form */}
      {showAdd && (
        <form
          onSubmit={handleCreate}
          className="rounded-3xl border border-stone-300 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Nuevo contacto rápido
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                Nombre completo
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. María Gómez"
                className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                Parentesco o descripción
              </label>
              <input
                type="text"
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                placeholder="Ej. Nieta / Vecina"
                className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                Número de teléfono
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Ej. +54 9 3476 60-1234"
                className="min-h-[52px] w-full rounded-xl border-2 border-stone-300 bg-white px-4 text-lg text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="submit"
              className="min-h-[54px] rounded-2xl bg-blue-800 px-6 text-lg font-bold text-white hover:bg-blue-900 dark:bg-amber-400 dark:text-slate-950"
            >
              Guardar Contacto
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

      {/* Search & Filter Bar */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-slate-500"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar contacto por nombre o teléfono..."
            className="min-h-[54px] w-full rounded-2xl border-2 border-stone-300 bg-white pl-12 pr-4 text-lg text-slate-900 placeholder:text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>

        <div
          role="tablist"
          aria-label="Filtrar contactos"
          className="grid grid-cols-2 gap-1.5 rounded-2xl bg-stone-200/80 p-1.5 dark:bg-slate-800 shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'all'}
            onClick={() => setTab('all')}
            className={`min-h-[46px] rounded-xl px-4 text-base font-bold transition-colors whitespace-nowrap ${
              tab === 'all'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-amber-300'
                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            Todos ({contacts.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'favorites'}
            onClick={() => setTab('favorites')}
            className={`min-h-[46px] rounded-xl px-4 text-base font-bold transition-colors whitespace-nowrap ${
              tab === 'favorites'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-amber-300'
                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            Favoritos ({favoritesCount})
          </button>
        </div>
      </div>

      {/* Contact Cards */}
      {filteredContacts.length === 0 ? (
        <div className="rounded-3xl border border-stone-300 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xl font-semibold text-slate-700 dark:text-slate-200">
            No encontramos contactos con esa búsqueda.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredContacts.map((contact) => {
            const hasImage = contact.photoUrl && !brokenImages[contact.id];
            return (
              <article
                key={contact.id}
                className="flex flex-col justify-between rounded-3xl border border-stone-300 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-4 min-w-0">
                    {hasImage ? (
                      <img
                        src={contact.photoUrl}
                        alt={contact.name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({
                            ...prev,
                            [contact.id]: true,
                          }))
                        }
                        className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-2xl object-cover border border-stone-200 dark:border-slate-700"
                      />
                    ) : (
                      <div className="flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-2xl bg-stone-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        <User className="h-10 w-10" />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="text-base font-semibold text-blue-800 dark:text-amber-300">
                        {contact.relation}
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white truncate">
                        {contact.name}
                      </h2>
                      <p className="mt-1 text-lg font-semibold tabular-nums text-slate-700 dark:text-slate-300">
                        {contact.phone}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(contact.id)}
                    aria-label={
                      contact.isFavorite
                        ? `Quitar ${contact.name} de favoritos`
                        : `Fijar ${contact.name} como favorito`
                    }
                    className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      contact.isFavorite
                        ? 'border-amber-500 bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                        : 'border-stone-300 text-slate-500 hover:bg-stone-100 dark:border-slate-700 dark:text-slate-400'
                    }`}
                  >
                    <Star
                      className={`h-6 w-6 ${
                        contact.isFavorite ? 'fill-current' : ''
                      }`}
                    />
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={`tel:${sanitizeDigits(contact.phone)}`}
                    className="flex min-h-[58px] items-center justify-center gap-2.5 rounded-2xl bg-blue-800 px-4 text-lg font-bold text-white hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors"
                  >
                    <Phone className="h-6 w-6 shrink-0" />
                    <span>Llamar</span>
                  </a>

                  <a
                    href={`https://wa.me/${sanitizeWhatsApp(contact.phone)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[58px] items-center justify-center gap-2.5 rounded-2xl bg-emerald-700 px-4 text-lg font-bold text-white hover:bg-emerald-800 transition-colors"
                  >
                    <MessageCircle className="h-6 w-6 shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-stone-200 pt-3 dark:border-slate-800">
                  {voiceEnabled ? (
                    <button
                      type="button"
                      onClick={() =>
                        onSpeak(
                          `${contact.name}, ${contact.relation}. Teléfono ${contact.phone}`
                        )
                      }
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3 text-base font-semibold text-slate-700 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <Volume2 className="h-5 w-5" />
                      <span>Escuchar datos</span>
                    </button>
                  ) : (
                    <span />
                  )}

                  <button
                    type="button"
                    onClick={() => onDeleteContact(contact.id)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-base font-semibold text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/50"
                  >
                    <Trash2 className="h-5 w-5" />
                    <span>Quitar</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
