"use client";
import { Check, Minus } from "lucide-react";
import { serviceNames, type Preferences } from "@/lib/preferences";
import { Icon } from "./ui";

const labels = {
  proches: "Mes proches",
  repas: "Mes repas",
  activites: "Mes activités",
  lit: "Mon lit",
  voix: "À la voix",
};
export function AccessibilitySettings({
  preferences,
  onChange,
  offlineReady,
}: {
  preferences: Preferences;
  onChange: (p: Preferences) => void;
  offlineReady: boolean;
}) {
  return (
    <>
      <p className="modal-intro">
        Un écran qui s’adapte à vous. Vos choix sont conservés sur cette
        tablette.
      </p>
      <div className="settings-list">
        {(
          [
            [
              "largeText",
              "Des textes plus grands",
              "Agrandir les textes et laisser l’écran défiler si nécessaire.",
            ],
            [
              "contrast",
              "Des contrastes renforcés",
              "Mieux distinguer les textes et les commandes.",
            ],
            [
              "sounds",
              "Un son après mes actions",
              "Un signal doux accompagne le retour visuel.",
            ],
            [
              "reducedMotion",
              "Moins d’animations",
              "Réduire les mouvements de l’interface.",
            ],
          ] as const
        ).map(([key, title, description]) => (
          <button
            key={key}
            className="setting-row"
            aria-pressed={preferences[key]}
            onClick={() =>
              onChange({ ...preferences, [key]: !preferences[key] })
            }
          >
            <span>
              <strong>{title}</strong>
              <small>{description}</small>
            </span>
            <span
              className={`toggle-label ${preferences[key] ? "enabled" : ""}`}
            >
              <Icon as={preferences[key] ? Check : Minus} size={20} />
              {preferences[key] ? "Activé" : "Désactivé"}
            </span>
          </button>
        ))}
      </div>
      <h3>Les services sur mon accueil</h3>
      <p>Touchez un service pour l’afficher ou le masquer.</p>
      <div className="choice-grid">
        {serviceNames.map((key) => (
          <button
            key={key}
            aria-pressed={!preferences.hidden.includes(key)}
            onClick={() =>
              onChange({
                ...preferences,
                hidden: preferences.hidden.includes(key)
                  ? preferences.hidden.filter((s) => s !== key)
                  : [...preferences.hidden, key],
              })
            }
          >
            <Icon
              as={preferences.hidden.includes(key) ? Minus : Check}
              size={22}
            />
            {labels[key]}
            <small>
              {preferences.hidden.includes(key) ? "Masqué" : "Affiché"}
            </small>
          </button>
        ))}
      </div>
      <p className="info-note">
        {offlineReady
          ? "Prête pour une utilisation hors ligne sur cette tablette."
          : "Le mode hors ligne sera disponible après un premier chargement complet de la version de production."}{" "}
        Les commandes restent des simulations.
      </p>
      <p className="small-note">
        Profil fictif : Jeanne, chambre 204. Aucune donnée médicale. Les
        réglages de chambre sont réinitialisés au rechargement.
      </p>
    </>
  );
}
