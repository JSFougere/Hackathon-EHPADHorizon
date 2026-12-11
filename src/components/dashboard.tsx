"use client";
import { useEffect, useState } from "react";
import {
  Accessibility,
  BedDouble,
  BellRing,
  Check,
  Flower2,
  Heart,
  House,
  Mic,
  ShieldCheck,
  Utensils,
  WifiOff,
  X,
} from "lucide-react";
import { useRoom } from "@/lib/use-room";
import { activities } from "@/lib/demo-data";
import type { Service } from "@/lib/preferences";
import { Devices } from "./devices";
import { Icon, Modal } from "./ui";
import { Services } from "./services";
import { AccessibilitySettings } from "./settings";

const services = [
  {
    id: "proches",
    label: "Mes proches",
    subtitle: "Un moment ensemble",
    icon: Heart,
    color: "peach",
  },
  {
    id: "repas",
    label: "Mes repas",
    subtitle: "Le menu du jour",
    icon: Utensils,
    color: "sand",
  },
  {
    id: "activites",
    label: "Mes activités",
    subtitle: "Au fil de la journée",
    icon: Flower2,
    color: "sage",
  },
  {
    id: "lit",
    label: "Mon lit",
    subtitle: "Bien m’installer",
    icon: BedDouble,
    color: "lavender",
  },
  {
    id: "voix",
    label: "À la voix",
    subtitle: "Dites simplement",
    icon: Mic,
    color: "sage",
  },
] as const;

export function Dashboard() {
  const model = useRoom();
  const {
    room,
    command,
    preferences,
    updatePreferences,
    feedback,
    setFeedback,
    error,
    ready,
  } = model;
  const [now, setNow] = useState<Date | null>(null);
  const [offline, setOffline] = useState(false);
  const [offlineReady, setOfflineReady] = useState(false);
  const [modal, setModal] = useState<Service | "accessibilite" | null>(null);
  const [registrations, setRegistrations] = useState<string[]>([]);
  const [mealChoices, setMealChoices] = useState<Record<number, number>>({});
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    const connection = () => setOffline(!navigator.onLine);
    connection();
    window.addEventListener("online", connection);
    window.addEventListener("offline", connection);
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      void navigator.serviceWorker
        .register("/sw.js")
        .then(() => navigator.serviceWorker.ready)
        .then(() => setOfflineReady(true))
        .catch(() => setOfflineReady(false));
    }
    return () => {
      clearInterval(timer);
      window.removeEventListener("online", connection);
      window.removeEventListener("offline", connection);
    };
  }, []);
  const nextActivity = activities
    .filter((a) => registrations.includes(a.id))
    .sort((a, b) => a.day - b.day || a.time.localeCompare(b.time))[0];
  const currentTitle =
    modal === "accessibilite"
      ? "Mon confort de lecture"
      : services.find((s) => s.id === modal)?.label;
  return (
    <div
      className={`app ${preferences.largeText ? "large-text" : ""} ${preferences.contrast ? "high-contrast" : ""} ${preferences.reducedMotion ? "reduced-motion" : ""}`}
    >
      <a className="skip-link" href="#room-controls">
        Aller aux commandes
      </a>
      <main className="dashboard" aria-busy={!ready}>
        <header className="header">
          <div className="greeting">
            <div className="eyebrow">
              <Icon as={House} size={16} /> MA CHAMBRE{" "}
              <span className="room-number">• 204</span>
            </div>
            <h1>
              Bonjour, Jeanne<span className="greeting-dot">.</span>
            </h1>
          </div>
          <div className="header-right">
            <div className="date-time">
              <time suppressHydrationWarning>
                {now
                  ? now.toLocaleTimeString("fr-FR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "— : —"}
              </time>
              <span>
                {now
                  ? now.toLocaleDateString("fr-FR", {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                    })
                  : "Bienvenue chez vous"}
              </span>
            </div>
            <button
              className="access-button"
              aria-label="Mon confort"
              onClick={() => setModal("accessibilite")}
            >
              <Icon as={Accessibility} size={28} />
              <span>Mon confort</span>
            </button>
          </div>
        </header>
        <div className="section-heading" id="room-controls">
          <h2>Bien chez vous</h2>
          <span className={`demo-label ${offline ? "is-offline" : ""}`}>
            <Icon as={offline ? WifiOff : ShieldCheck} size={18} />
            {offline
              ? "Hors ligne · simulation locale"
              : "Démonstration · équipements simulés"}
          </span>
        </div>
        <Devices room={room} command={command} />
        <nav
          className="services-grid"
          aria-label="Mes services"
          style={{
            gridTemplateColumns: `repeat(${Math.max(1, services.filter((s) => !preferences.hidden.includes(s.id)).length)}, minmax(0, 1fr))`,
          }}
        >
          {services
            .filter((s) => !preferences.hidden.includes(s.id))
            .map((service) => (
              <button
                key={service.id}
                className="service-button"
                onClick={() => setModal(service.id)}
              >
                <span className={`service-icon ${service.color}`}>
                  <Icon as={service.icon} size={27} />
                </span>
                <span>
                  <strong>{service.label}</strong>
                  <small>{service.subtitle}</small>
                </span>
              </button>
            ))}
          {preferences.hidden.length === services.length && (
            <p className="services-hidden">
              Vos services sont masqués. Retrouvez-les dans « Mon confort ».
            </p>
          )}
        </nav>
        <div className="feedback-row">
          <p role="status" aria-live="polite" aria-atomic="true">
            <Icon as={Check} size={18} />
            {feedback}
          </p>
          <span>
            {nextActivity
              ? `${nextActivity.day === 0 ? "Aujourd’hui" : nextActivity.day === 1 ? "Demain" : "Après-demain"}, ${nextActivity.time} · ${nextActivity.name}`
              : "Prenez le temps, vous êtes chez vous."}
          </span>
        </div>
        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}
        <footer className={`help-bar ${room.call ? "call-active" : ""}`}>
          <div className="help-caption">
            <span className="help-symbol">
              <Icon as={BellRing} size={29} />
            </span>
            <div>
              <strong>
                {room.call
                  ? "Demande simulée enregistrée"
                  : "Besoin d’un coup de main ?"}
              </strong>
              <span>
                {room.call
                  ? "Aucun soignant n’a été contacté."
                  : "Appel de démonstration · aucun soignant contacté"}
              </span>
            </div>
          </div>
          {room.call ? (
            <button
              className="cancel-call"
              onClick={() =>
                void command(
                  { type: "call.cancel" },
                  "La demande simulée est annulée.",
                )
              }
            >
              <Icon as={X} />
              Annuler la demande
            </button>
          ) : (
            <button
              className="call-button"
              onClick={() =>
                void command(
                  { type: "call.request" },
                  "Demande simulée enregistrée. Aucun soignant n’a été contacté.",
                )
              }
            >
              <Icon as={BellRing} size={27} />
              Appeler un soignant<span>Simulation</span>
            </button>
          )}
        </footer>
      </main>
      {modal && (
        <Modal
          title={currentTitle || "Mes services"}
          onClose={() => setModal(null)}
          footer={
            <div className="dialog-call">
              <span role="status">
                {room.call
                  ? "Demande simulée enregistrée. Aucun soignant contacté."
                  : "Démonstration · aucun soignant contacté"}
              </span>
              {room.call ? (
                <button
                  className="cancel-call"
                  onClick={() =>
                    void command(
                      { type: "call.cancel" },
                      "Demande simulée annulée.",
                    )
                  }
                >
                  <Icon as={X} />
                  Annuler la demande
                </button>
              ) : (
                <button
                  className="call-button"
                  onClick={() =>
                    void command(
                      { type: "call.request" },
                      "Demande simulée enregistrée. Aucun soignant n’a été contacté.",
                    )
                  }
                >
                  <Icon as={BellRing} />
                  Appeler un soignant<span>Simulation</span>
                </button>
              )}
            </div>
          }
        >
          {modal === "accessibilite" ? (
            <AccessibilitySettings
              preferences={preferences}
              onChange={updatePreferences}
              offlineReady={offlineReady}
            />
          ) : (
            <Services
              key={modal}
              service={modal}
              room={room}
              command={command}
              setFeedback={setFeedback}
              registrations={registrations}
              setRegistrations={setRegistrations}
              mealChoices={mealChoices}
              setMealChoices={setMealChoices}
              showActivities={() => setModal("activites")}
            />
          )}
        </Modal>
      )}
    </div>
  );
}
