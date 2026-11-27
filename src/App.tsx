import { useEffect, useState } from 'react';
import {
  DEFAULT_CONTACTS,
  DEFAULT_EMERGENCY,
  DEFAULT_MEDICATIONS,
  DEFAULT_MESSAGES,
  DEFAULT_PHOTOS,
  DEFAULT_PROCEDURES_INFO,
  DEFAULT_SAN_LORENZO_AGENDA,
  DEFAULT_SETTINGS,
  DEFAULT_SOCIAL_EVENTS,
  DEFAULT_SOCIAL_POSTS,
} from './data/defaults';
import { useOnlineStatus, usePWAInstall } from './hooks/usePWAInstall';
import {
  AlbumPhoto,
  AppId,
  Contact,
  CulturalEvent,
  EmergencyProfile,
  MedicationItem,
  NoteMessage,
  OSSettings,
  PublicServiceTab,
  SeniorProceduresInfo,
  SocialEvent,
  SocialPost,
} from './types';
import { speakText, stopSpeech } from './utils/speech';
import { TopBar } from './components/TopBar';
import { HomeLauncher } from './components/HomeLauncher';
import { SettingsModal } from './components/SettingsModal';
import { EmergencyModal } from './components/EmergencyModal';
import { OSGuideModal } from './components/OSGuideModal';
import { InstallPhoneModal } from './components/InstallPhoneModal';
import { FamilyContactsApp } from './components/apps/FamilyContactsApp';
import { SocialLifeApp } from './components/apps/SocialLifeApp';
import { SanLorenzoAgendaApp } from './components/apps/SanLorenzoAgendaApp';
import { PublicServicesApp } from './components/apps/PublicServicesApp';
import { MessagesNotesApp } from './components/apps/MessagesNotesApp';
import { MedicationsApp } from './components/apps/MedicationsApp';
import { PhotosAlbumApp } from './components/apps/PhotosAlbumApp';
import { RadioNewsApp } from './components/apps/RadioNewsApp';
import { ToolsApp } from './components/apps/ToolsApp';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const APP_TITLES: Record<AppId, string> = {
  home: 'Tecno Social',
  contacts: 'Llamar a Familia',
  social: 'Vida Social y Amigos',
  agenda: 'Agenda Cultural · San Lorenzo',
  tramites: 'PAMI · ANSES · Mi Argentina',
  messages: 'Mensajes y Notas',
  medications: 'Medicamentos',
  photos: 'Fotos de Familia',
  radio: 'Radio y Lectura',
  tools: 'Herramientas Útiles',
};

export default function App() {
  const [activeApp, setActiveApp] = useState<AppId>('home');
  const [activeServiceTab, setActiveServiceTab] =
    useState<PublicServiceTab>('pami');
  const [settings, setSettings] = useState<OSSettings>(() =>
    loadStored('claro_os_settings', DEFAULT_SETTINGS)
  );
  const [contacts, setContacts] = useState<Contact[]>(() =>
    loadStored('claro_os_contacts', DEFAULT_CONTACTS)
  );
  const [messages, setMessages] = useState<NoteMessage[]>(() =>
    loadStored('claro_os_messages', DEFAULT_MESSAGES)
  );
  const [medications, setMedications] = useState<MedicationItem[]>(() =>
    loadStored('claro_os_meds', DEFAULT_MEDICATIONS)
  );
  const [photos, setPhotos] = useState<AlbumPhoto[]>(() =>
    loadStored('claro_os_photos', DEFAULT_PHOTOS)
  );
  const [trashedPhotos, setTrashedPhotos] = useState<AlbumPhoto[]>(() =>
    loadStored('claro_os_trashed_photos', [])
  );
  const [socialPosts, setSocialPosts] = useState<SocialPost[]>(() =>
    loadStored('claro_os_social_posts', DEFAULT_SOCIAL_POSTS)
  );
  const [socialEvents, setSocialEvents] = useState<SocialEvent[]>(() =>
    loadStored('claro_os_social_events', DEFAULT_SOCIAL_EVENTS)
  );
  const [culturalEvents, setCulturalEvents] = useState<CulturalEvent[]>(() =>
    loadStored('tecno_social_san_lorenzo_agenda', DEFAULT_SAN_LORENZO_AGENDA)
  );
  const [emergency, setEmergency] = useState<EmergencyProfile>(() =>
    loadStored('claro_os_emergency', DEFAULT_EMERGENCY)
  );
  const [proceduresInfo, setProceduresInfo] = useState<SeniorProceduresInfo>(
    () => loadStored('tecno_social_procedures', DEFAULT_PROCEDURES_INFO)
  );

  const [showSettings, setShowSettings] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);
  const [showOSGuide, setShowOSGuide] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const isOnline = useOnlineStatus();

  useEffect(() => {
    try {
      localStorage.setItem('claro_os_settings', JSON.stringify(settings));
    } catch {}
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem('claro_os_contacts', JSON.stringify(contacts));
    } catch {}
  }, [contacts]);

  useEffect(() => {
    try {
      localStorage.setItem('claro_os_messages', JSON.stringify(messages));
    } catch {}
  }, [messages]);

  useEffect(() => {
    try {
      localStorage.setItem('claro_os_meds', JSON.stringify(medications));
    } catch {}
  }, [medications]);

  useEffect(() => {
    try {
      localStorage.setItem('claro_os_photos', JSON.stringify(photos));
    } catch {}
  }, [photos]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'claro_os_trashed_photos',
        JSON.stringify(trashedPhotos)
      );
    } catch {}
  }, [trashedPhotos]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'claro_os_social_posts',
        JSON.stringify(socialPosts)
      );
    } catch {}
  }, [socialPosts]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'claro_os_social_events',
        JSON.stringify(socialEvents)
      );
    } catch {}
  }, [socialEvents]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'tecno_social_san_lorenzo_agenda',
        JSON.stringify(culturalEvents)
      );
    } catch {}
  }, [culturalEvents]);

  useEffect(() => {
    try {
      localStorage.setItem('claro_os_emergency', JSON.stringify(emergency));
    } catch {}
  }, [emergency]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'tecno_social_procedures',
        JSON.stringify(proceduresInfo)
      );
    } catch {}
  }, [proceduresInfo]);

  useEffect(() => {
    const root = document.documentElement;
    if (settings.highContrastDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    root.style.fontSize =
      settings.textScale === 'normal'
        ? '16px'
        : settings.textScale === 'large'
        ? '18px'
        : '20px';
  }, [settings.highContrastDark, settings.textScale]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {}
  };

  const handleSpeak = (text: string) => {
    setIsSpeaking(true);
    speakText(text, () => setIsSpeaking(false));
  };

  const handleStopSpeech = () => {
    stopSpeech();
    setIsSpeaking(false);
  };

  const handleSpeakDailySummary = () => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
    });
    const pendingMeds = medications.filter((m) => !m.takenToday).length;
    const unread = messages.filter((m) => !m.read).length;
    const joined =
      socialEvents.filter((e) => e.joined).length +
      culturalEvents.filter((e) => e.going).length;

    const summary = `Hola ${settings.userName}. Son las ${timeStr}. ${
      pendingMeds > 0
        ? `Tienes ${pendingMeds} medicamentos pendientes por tomar hoy.`
        : 'Ya tomaste todos tus medicamentos de hoy.'
    } ${
      unread > 0
        ? `Tienes ${unread} mensajes nuevos.`
        : 'No tienes mensajes sin leer.'
    } ${
      joined > 0
        ? `Tienes ${joined} salidas o eventos anotados en San Lorenzo.`
        : 'Puedes revisar ferias y recitales en la Agenda Cultural de San Lorenzo.'
    }`;
    handleSpeak(summary);
  };

  const handleInstallClick = () => {
    setShowInstallModal(true);
  };

  const handleDownloadBackup = () => {
    try {
      const payload = {
        exportedAt: new Date().toISOString(),
        app: 'Tecno Social',
        settings,
        contacts,
        medications,
        messages,
        emergency,
        proceduresInfo,
        culturalEvents,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `respaldo-tecno-social-${new Date()
        .toISOString()
        .slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {}
  };

  const getAppSummarySpeech = () => {
    switch (activeApp) {
      case 'contacts':
        return `Estás en Llamar a Familia. Tienes ${contacts.length} contactos guardados.`;
      case 'social':
        return `Estás en Vida Social y Amigos. Hay ${socialPosts.length} publicaciones y ${socialEvents.length} actividades cercanas.`;
      case 'agenda':
        return `Estás en la Agenda Cultural de la Municipalidad de San Lorenzo, Santa Fe. Hay ${culturalEvents.length} ferias, recitales y propuestas culturales.`;
      case 'tramites':
        return 'Estás en PAMI, ANSES y Mi Argentina. Puedes llamar al 138 o 130, ver las direcciones en San Lorenzo o abrir las páginas oficiales.';
      case 'messages':
        return `Estás en Mensajes y Notas. Tienes ${messages.length} mensajes guardados.`;
      case 'medications': {
        const pending = medications.filter((m) => !m.takenToday).length;
        return `Estás en Medicamentos. Te faltan ${pending} medicamentos por marcar hoy.`;
      }
      case 'photos':
        return `Estás en Fotos de Familia. Hay ${photos.length} recuerdos protegidos en tu álbum.`;
      case 'radio':
        return 'Estás en Radio y Lectura. Puedes encender la música tranquila o escuchar los artículos del día.';
      case 'tools':
        return 'Estás en Herramientas Útiles. Tienes calculadora grande, lupa de texto, calendario y linterna.';
      default:
        return '';
    }
  };

  const handleMovePhotoToTrash = (id: string) => {
    const target = photos.find((p) => p.id === id);
    if (!target) return;
    const todayLabel = new Date().toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
    });
    setPhotos((prev) => prev.filter((p) => p.id !== id));
    setTrashedPhotos((prev) => [{ ...target, deletedAt: todayLabel }, ...prev]);
  };

  const handleRestorePhoto = (id: string) => {
    const target = trashedPhotos.find((p) => p.id === id);
    if (!target) return;
    const { deletedAt: _omit, ...restored } = target;
    setTrashedPhotos((prev) => prev.filter((p) => p.id !== id));
    setPhotos((prev) => [...prev, restored]);
  };

  const handlePermanentDeletePhoto = (id: string) => {
    setTrashedPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  const handleSaveAgendaReminder = (ev: CulturalEvent) => {
    setMessages((prev) => [
      {
        id: `m-sl-${Date.now()}`,
        sender: 'Recordatorio San Lorenzo',
        relation: ev.category,
        timeLabel: `${ev.dateLabel} · ${ev.timeLabel}`,
        text: `${ev.title} en ${ev.venue} (${ev.address}).`,
        read: true,
      },
      ...prev,
    ]);
  };

  return (
    <div className="min-h-screen bg-[#F6F5F0] text-slate-900 dark:bg-[#0B0E14] dark:text-slate-100 transition-colors">
      <TopBar
        activeApp={activeApp}
        appTitle={APP_TITLES[activeApp]}
        onGoHome={() => setActiveApp('home')}
        onOpenSettings={() => setShowSettings(true)}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        isSpeaking={isSpeaking}
        onSpeakSummary={
          activeApp !== 'home' && settings.voiceEnabled
            ? () => handleSpeak(getAppSummarySpeech())
            : undefined
        }
        onStopSpeech={handleStopSpeech}
      />

      {!isOnline && (
        <div
          role="status"
          className="border-b border-amber-400 bg-amber-100 px-4 py-2 text-center text-base font-bold text-amber-950 dark:bg-amber-950 dark:text-amber-100"
        >
          Sin conexión o señal débil: Tecno Social sigue funcionando con tus
          datos y copia guardada.
        </div>
      )}

      <main className="pb-12">
        {activeApp === 'home' && (
          <HomeLauncher
            settings={settings}
            medications={medications}
            messages={messages}
            socialPosts={socialPosts}
            socialEvents={socialEvents}
            culturalEvents={culturalEvents}
            onOpenApp={(app) => setActiveApp(app)}
            onOpenPublicService={(tab) => {
              setActiveServiceTab(tab);
              setActiveApp('tramites');
            }}
            onOpenEmergency={() => setShowEmergency(true)}
            onOpenOSGuide={() => setShowOSGuide(true)}
            isSpeaking={isSpeaking}
            onSpeakDailySummary={handleSpeakDailySummary}
            onStopSpeech={handleStopSpeech}
            pwaInstallable={isInstallable}
            pwaInstalled={isInstalled}
            isIOS={isIOS}
            onInstallPWA={handleInstallClick}
          />
        )}

        {activeApp === 'contacts' && (
          <FamilyContactsApp
            contacts={contacts}
            onAddContact={(c) => setContacts((prev) => [c, ...prev])}
            onImportContacts={(incoming) => {
              const normalize = (p: string) => p.replace(/[^\d]/g, '').slice(-8);
              const existingSet = new Set(contacts.map((c) => normalize(c.phone)));
              const uniqueNew = incoming.filter((item) => {
                const key = normalize(item.phone);
                if (!key || existingSet.has(key)) return false;
                existingSet.add(key);
                return true;
              });
              if (uniqueNew.length > 0) {
                setContacts((prev) => [...prev, ...uniqueNew]);
              }
              return uniqueNew.length;
            }}
            onToggleFavorite={(id) =>
              setContacts((prev) =>
                prev.map((c) =>
                  c.id === id ? { ...c, isFavorite: !c.isFavorite } : c
                )
              )
            }
            onDeleteContact={(id) =>
              setContacts((prev) => prev.filter((c) => c.id !== id))
            }
            onSpeak={handleSpeak}
            voiceEnabled={settings.voiceEnabled}
          />
        )}

        {activeApp === 'social' && (
          <SocialLifeApp
            userName={settings.userName}
            posts={socialPosts}
            events={socialEvents}
            albumPhotos={photos}
            onAddPost={(post) => setSocialPosts((prev) => [post, ...prev])}
            onToggleLike={(postId) =>
              setSocialPosts((prev) =>
                prev.map((p) =>
                  p.id === postId
                    ? {
                        ...p,
                        liked: !p.liked,
                        likesCount: p.liked
                          ? Math.max(0, p.likesCount - 1)
                          : p.likesCount + 1,
                      }
                    : p
                )
              )
            }
            onAddReply={(postId, text) =>
              setSocialPosts((prev) =>
                prev.map((p) =>
                  p.id === postId
                    ? {
                        ...p,
                        replies: [
                          ...p.replies,
                          {
                            id: `sr-${Date.now()}`,
                            author: settings.userName || 'Elena',
                            text,
                            timeLabel: 'Justo ahora',
                          },
                        ],
                      }
                    : p
                )
              )
            }
            onToggleJoinEvent={(eventId) =>
              setSocialEvents((prev) =>
                prev.map((ev) =>
                  ev.id === eventId
                    ? {
                        ...ev,
                        joined: !ev.joined,
                        attendeesCount: ev.joined
                          ? Math.max(0, ev.attendeesCount - 1)
                          : ev.attendeesCount + 1,
                      }
                    : ev
                )
              )
            }
            onAddEvent={(event) =>
              setSocialEvents((prev) => [event, ...prev])
            }
            onSpeak={handleSpeak}
            voiceEnabled={settings.voiceEnabled}
          />
        )}

        {activeApp === 'agenda' && (
          <SanLorenzoAgendaApp
            events={culturalEvents}
            onToggleGoing={(id) =>
              setCulturalEvents((prev) =>
                prev.map((ev) =>
                  ev.id === id ? { ...ev, going: !ev.going } : ev
                )
              )
            }
            onAddEvent={(ev) =>
              setCulturalEvents((prev) => [ev, ...prev])
            }
            onSaveReminderNote={handleSaveAgendaReminder}
            onSpeak={handleSpeak}
            voiceEnabled={settings.voiceEnabled}
          />
        )}

        {activeApp === 'tramites' && (
          <PublicServicesApp
            activeTab={activeServiceTab}
            onChangeTab={setActiveServiceTab}
            info={proceduresInfo}
            onUpdateInfo={setProceduresInfo}
            onSpeak={handleSpeak}
            voiceEnabled={settings.voiceEnabled}
          />
        )}

        {activeApp === 'messages' && (
          <MessagesNotesApp
            messages={messages}
            onAddNote={(n) => setMessages((prev) => [n, ...prev])}
            onMarkRead={(id) =>
              setMessages((prev) =>
                prev.map((m) => (m.id === id ? { ...m, read: true } : m))
              )
            }
            onDeleteNote={(id) =>
              setMessages((prev) => prev.filter((m) => m.id !== id))
            }
            onSpeak={handleSpeak}
            voiceEnabled={settings.voiceEnabled}
          />
        )}

        {activeApp === 'medications' && (
          <MedicationsApp
            medications={medications}
            onToggleTaken={(id) =>
              setMedications((prev) =>
                prev.map((m) =>
                  m.id === id ? { ...m, takenToday: !m.takenToday } : m
                )
              )
            }
            onAddMedication={(med) =>
              setMedications((prev) => [...prev, med])
            }
            onDeleteMedication={(id) =>
              setMedications((prev) => prev.filter((m) => m.id !== id))
            }
            onResetDay={() =>
              setMedications((prev) =>
                prev.map((m) => ({ ...m, takenToday: false }))
              )
            }
            onSpeak={handleSpeak}
            voiceEnabled={settings.voiceEnabled}
          />
        )}

        {activeApp === 'photos' && (
          <PhotosAlbumApp
            photos={photos}
            trashedPhotos={trashedPhotos}
            onAddPhoto={(p) => setPhotos((prev) => [...prev, p])}
            onMoveToTrash={handleMovePhotoToTrash}
            onRestorePhoto={handleRestorePhoto}
            onPermanentDelete={handlePermanentDeletePhoto}
            onSpeak={handleSpeak}
            voiceEnabled={settings.voiceEnabled}
          />
        )}

        {activeApp === 'radio' && (
          <RadioNewsApp
            onSpeak={handleSpeak}
            voiceEnabled={settings.voiceEnabled}
          />
        )}

        {activeApp === 'tools' && (
          <ToolsApp
            onSpeak={handleSpeak}
            voiceEnabled={settings.voiceEnabled}
          />
        )}
      </main>

      {showSettings && (
        <SettingsModal
          settings={settings}
          onUpdateSettings={setSettings}
          onClose={() => setShowSettings(false)}
          pwaInstallable={isInstallable}
          pwaInstalled={isInstalled}
          isIOS={isIOS}
          onInstallPWA={handleInstallClick}
        />
      )}

      {showEmergency && (
        <EmergencyModal
          profile={emergency}
          onUpdateProfile={setEmergency}
          onClose={() => setShowEmergency(false)}
        />
      )}

      {showOSGuide && (
        <OSGuideModal
          onClose={() => setShowOSGuide(false)}
          onToggleFullscreen={handleToggleFullscreen}
          isFullscreen={isFullscreen}
          pwaInstallable={isInstallable}
          isIOS={isIOS}
          onInstallPWA={handleInstallClick}
        />
      )}

      {showInstallModal && (
        <InstallPhoneModal
          onClose={() => setShowInstallModal(false)}
          isInstallable={isInstallable}
          isInstalled={isInstalled}
          isIOS={isIOS}
          onTriggerNativeInstall={install}
          onDownloadBackup={handleDownloadBackup}
          onSpeak={handleSpeak}
          voiceEnabled={settings.voiceEnabled}
        />
      )}
    </div>
  );
}
