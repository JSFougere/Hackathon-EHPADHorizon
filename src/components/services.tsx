"use client";
import { useEffect, useState } from "react";
import {
  BedDouble,
  BookOpen,
  Check,
  Clock,
  Image as ImageIcon,
  MapPin,
  Phone,
  PhoneOff,
  Play,
  Square,
  Utensils,
  Video,
} from "lucide-react";
import { activities, contacts, menus } from "@/lib/demo-data";
import { limits, type RoomState } from "@/lib/room";
import type { Service } from "@/lib/preferences";
import type { RunCommand } from "./devices";
import { Icon, Stepper } from "./ui";
import { Voice } from "./voice";

type Props = {
  service: Service;
  room: RoomState;
  command: RunCommand;
  setFeedback: (text: string) => void;
  registrations: string[];
  setRegistrations: (ids: string[]) => void;
  mealChoices: Record<number, number>;
  setMealChoices: (choices: Record<number, number>) => void;
  showActivities: () => void;
};
export function Services(props: Props) {
  if (props.service === "proches") return <Family />;
  if (props.service === "repas") return <Meals {...props} />;
  if (props.service === "activites") return <Activities {...props} />;
  if (props.service === "lit")
    return <Bed room={props.room} command={props.command} />;
  return (
    <Voice
      command={props.command}
      tvOn={props.room.tv.on}
      showActivities={props.showActivities}
    />
  );
}

function Family() {
  const [tab, setTab] = useState("contacts");
  const [call, setCall] = useState<{ name: string; video: boolean } | null>(
    null,
  );
  const [playing, setPlaying] = useState(false);
  const [audioMessage, setAudioMessage] = useState("");
  useEffect(
    () => () => {
      window.speechSynthesis?.cancel();
    },
    [],
  );
  function playMessage() {
    if (!("speechSynthesis" in window)) {
      setAudioMessage(
        "La lecture audio est indisponible. Le message est écrit ci-dessous.",
      );
      return;
    }
    if (playing) {
      speechSynthesis.cancel();
      setPlaying(false);
      return;
    }
    const message = new SpeechSynthesisUtterance(
      "Bonjour mamie ! Je pense bien à toi. On vient te voir dimanche après-midi. Je t’embrasse.",
    );
    message.lang = "fr-FR";
    message.rate = 0.85;
    message.onend = () => setPlaying(false);
    message.onerror = () => {
      setPlaying(false);
      setAudioMessage(
        "La lecture audio est indisponible. Le texte reste disponible.",
      );
    };
    speechSynthesis.speak(message);
    setPlaying(true);
  }
  return (
    <>
      <p className="modal-intro">
        Les petites attentions font les belles journées.
      </p>
      <div className="tabs" role="group" aria-label="Contenu familial">
        {[
          ["contacts", "Mes contacts"],
          ["album", "L’album"],
          ["messages", "Messages vocaux"],
        ].map(([id, label]) => (
          <button
            key={id}
            aria-pressed={tab === id}
            onClick={() => {
              setTab(id);
              window.speechSynthesis?.cancel();
              setPlaying(false);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {call ? (
        <div className="simulated-call" role="status">
          <span className="avatar peach">
            {call.name.slice(0, 2).toUpperCase()}
          </span>
          <h3>{call.name}</h3>
          <p>{call.video ? "Appel vidéo simulé" : "Appel audio simulé"}</p>
          <p>Aucune connexion réelle. Caméra et microphone désactivés.</p>
          <button className="call-button" onClick={() => setCall(null)}>
            <Icon as={PhoneOff} />
            Raccrocher
          </button>
        </div>
      ) : tab === "contacts" ? (
        <div className="contact-list">
          {contacts.map((contact) => (
            <article className="contact-card" key={contact.name}>
              <span
                className={`avatar ${contact.color}`}
                aria-label="Portrait fictif illustré"
              >
                {contact.initials}
              </span>
              <div className="contact-name">
                <h3>{contact.name}</h3>
                <p>{contact.relation}</p>
              </div>
              <div className="contact-actions">
                <button
                  onClick={() => setCall({ name: contact.name, video: false })}
                  aria-label={`Appeler ${contact.name} en audio, simulation`}
                >
                  <Icon as={Phone} />
                  Audio
                </button>
                <button
                  onClick={() => setCall({ name: contact.name, video: true })}
                  aria-label={`Appeler ${contact.name} en vidéo, simulation`}
                >
                  <Icon as={Video} />
                  Vidéo
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : tab === "album" ? (
        <div className="album-grid">
          {[
            ["garden", "Un dimanche au jardin", "Des souvenirs à partager"],
            ["sea", "Souvenirs de vacances", "Une parenthèse au bord de l’eau"],
            [
              "flowers",
              "Un bouquet pour vous",
              "Les petites joies du quotidien",
            ],
          ].map(([scene, title, subtitle]) => (
            <figure key={scene}>
              <img
                src={`/album-${scene}.svg`}
                alt={title + " — illustration de démonstration"}
                width={480}
                height={320}
              />
              <figcaption>
                <strong>{title}</strong>
                <span>{subtitle}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <article className="voice-message">
          <span className="eyebrow">THOMAS · MESSAGE FICTIF</span>
          <h3>Un petit bonjour</h3>
          <p>
            « Bonjour mamie ! Je pense bien à toi. On vient te voir dimanche
            après-midi. Je t’embrasse. »
          </p>
          <button className="primary-button" onClick={playMessage}>
            <Icon as={playing ? Square : Play} />
            {playing ? "Arrêter le message" : "Écouter le message"}
          </button>
          <p role="status">{audioMessage}</p>
        </article>
      )}
      <p className="small-note">
        <Icon as={ImageIcon} size={18} />
        Contacts et souvenirs fictifs. L’album contient des illustrations de
        démonstration.
      </p>
    </>
  );
}

function Meals({ mealChoices, setMealChoices, setFeedback }: Props) {
  const [day, setDay] = useState(0);
  const menu = menus[day];
  return (
    <>
      <p className="modal-intro">Qu’est-ce qui vous ferait plaisir ?</p>
      <div className="tabs" role="group" aria-label="Jour du menu">
        {menus.map((m, i) => (
          <button
            key={m.day}
            aria-pressed={day === i}
            onClick={() => setDay(i)}
          >
            {m.day}
          </button>
        ))}
      </div>
      <article className="menu-card">
        <div className="menu-heading">
          <span className="service-icon sand">
            <Icon as={Utensils} size={32} />
          </span>
          <div>
            <span className="eyebrow">LE DÉJEUNER</span>
            <h3>À table, tout simplement</h3>
          </div>
          <span className="meal-time">12 h 00</span>
        </div>
        <div className="menu-course">
          <span>Pour commencer</span>
          <strong>{menu.starter}</strong>
        </div>
        <fieldset className="meal-options">
          <legend>Mon plat, au choix</legend>
          {menu.dishes.map((dish, i) => (
            <button
              key={dish}
              aria-pressed={mealChoices[day] === i}
              onClick={() => {
                setMealChoices({ ...mealChoices, [day]: i });
                setFeedback(
                  "Votre choix de repas est enregistré pour cette démonstration.",
                );
              }}
            >
              <span>{dish}</span>
              <span>
                {mealChoices[day] === i ? (
                  <>
                    <Icon as={Check} size={22} />
                    Mon choix
                  </>
                ) : (
                  "Choisir"
                )}
              </span>
            </button>
          ))}
        </fieldset>
        <div className="menu-course">
          <span>La touche sucrée</span>
          <strong>{menu.dessert}</strong>
        </div>
        <p className="selection-note" role="status">
          {mealChoices[day] !== undefined
            ? "Votre choix est enregistré pour cette démonstration."
            : "Touchez le plat de votre choix."}
        </p>
      </article>
      <article className="dinner-card">
        <span className="eyebrow">LE DÎNER · 18 H 30</span>
        <p>{menu.dinner}</p>
      </article>
      <p className="small-note">
        Menus fictifs et choix simulés, conservés pendant cette visite. Aucun
        repas n’est commandé auprès de l’établissement.
      </p>
    </>
  );
}

function Activities({ registrations, setRegistrations, setFeedback }: Props) {
  const [day, setDay] = useState(0);
  return (
    <>
      <p className="modal-intro">
        Une rencontre, une découverte, ou simplement un bon moment.
      </p>
      <div className="tabs" role="group" aria-label="Jour des activités">
        {["Aujourd’hui", "Demain", "Après-demain"].map((label, i) => (
          <button
            key={label}
            aria-pressed={day === i}
            onClick={() => setDay(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="activity-list">
        {activities
          .filter((a) => a.day === day)
          .map((activity) => {
            const registered = registrations.includes(activity.id);
            return (
              <article className="activity-card" key={activity.id}>
                <div className="activity-time">
                  <Icon as={Clock} />
                  <strong>{activity.time}</strong>
                  <span>{activity.duration}</span>
                </div>
                <div className="activity-details">
                  <span className="eyebrow">{activity.category}</span>
                  <h3>{activity.name}</h3>
                  <p>
                    <Icon as={MapPin} size={18} />
                    {activity.place}
                  </p>
                </div>
                <button
                  aria-pressed={registered}
                  className={
                    registered ? "registered-button" : "primary-button"
                  }
                  onClick={() => {
                    setRegistrations(
                      registered
                        ? registrations.filter((id) => id !== activity.id)
                        : [...registrations, activity.id],
                    );
                    setFeedback(
                      registered
                        ? "Votre inscription simulée est annulée."
                        : `Inscription simulée : ${activity.name}. Un rappel apparaît sur l’accueil.`,
                    );
                  }}
                >
                  {registered ? (
                    <>
                      <Icon as={Check} />
                      Inscrit · Annuler
                    </>
                  ) : (
                    "M’inscrire"
                  )}
                </button>
              </article>
            );
          })}
      </div>
      <p className="info-note" role="status">
        {registrations.length
          ? `${registrations.length} inscription${registrations.length > 1 ? "s" : ""} simulée${registrations.length > 1 ? "s" : ""}. Votre prochaine activité apparaît sur l’accueil.`
          : "Choisissez une activité pour afficher votre rappel sur l’accueil."}
      </p>
      <p className="small-note">
        Programme de démonstration. Les inscriptions sont conservées pendant
        cette visite et ne sont transmises à personne.
      </p>
    </>
  );
}

function Bed({ room, command }: { room: RoomState; command: RunCommand }) {
  const { bed } = room;
  const [message, setMessage] = useState(
    "Choisissez la position qui vous convient.",
  );
  const run: RunCommand = async (c, m) => {
    const ok = await command(c, m);
    setMessage(ok ? m || "Position réglée." : "Réglage indisponible.");
    return ok;
  };
  return (
    <>
      <p className="modal-intro">
        Un peu de lecture, un moment de repos. Installez-vous confortablement.
      </p>
      <div
        className="bed-preview"
        aria-label={`Position simulée : dossier ${bed.back} degrés, jambes ${bed.legs} degrés`}
      >
        <svg
          viewBox="0 0 420 150"
          role="img"
          aria-label="Illustration de la position du lit"
        >
          <path
            d="M45 121H370M65 121v17M350 121v17"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <g stroke="#30443c" strokeWidth="17" strokeLinecap="round">
            <path
              d={`M190 101 L${190 - 115 * Math.cos((bed.back * Math.PI) / 180)} ${101 - 115 * Math.sin((bed.back * Math.PI) / 180)}`}
            />
            <path d="M190 101h65" />
            <path
              d={`M255 101 L${255 + 95 * Math.cos((bed.legs * Math.PI) / 180)} ${101 - 95 * Math.sin((bed.legs * Math.PI) / 180)}`}
            />
          </g>
          <circle cx="190" cy="101" r="7" fill="#e9c9b7" />
          <circle cx="255" cy="101" r="7" fill="#e9c9b7" />
        </svg>
        <span>Lit simulé · aucun équipement connecté</span>
      </div>
      <div className="bed-controls">
        <article>
          <h3>Le dossier</h3>
          <Stepper
            label="le dossier du lit"
            value={`${bed.back}°`}
            minDisabled={bed.back === 0 || !room.available.bed}
            maxDisabled={bed.back >= limits.bed.back || !room.available.bed}
            onMinus={() =>
              void run(
                { type: "bed.back", delta: -5 },
                "Le dossier est abaissé.",
              )
            }
            onPlus={() =>
              void run({ type: "bed.back", delta: 5 }, "Le dossier est relevé.")
            }
          />
        </article>
        <article>
          <h3>Les jambes</h3>
          <Stepper
            label="les jambes du lit"
            value={`${bed.legs}°`}
            minDisabled={bed.legs === 0 || !room.available.bed}
            maxDisabled={bed.legs >= limits.bed.legs || !room.available.bed}
            onMinus={() =>
              void run(
                { type: "bed.legs", delta: -5 },
                "Les jambes sont abaissées.",
              )
            }
            onPlus={() =>
              void run(
                { type: "bed.legs", delta: 5 },
                "Les jambes sont relevées.",
              )
            }
          />
        </article>
      </div>
      <h3>Mes positions favorites</h3>
      <div className="bed-presets">
        {(
          [
            ["flat", "À plat", BedDouble],
            ["read", "Lecture", BookOpen],
            ["rest", "Repos", BedDouble],
          ] as const
        ).map(([preset, label, icon]) => (
          <button
            key={preset}
            disabled={!room.available.bed}
            onClick={() =>
              void run(
                { type: "bed.preset", preset },
                `Position « ${label} » sélectionnée.`,
              )
            }
          >
            <Icon as={icon} />
            {label}
          </button>
        ))}
      </div>
      <p className="selection-note" role="status">
        {message}
      </p>
      <p className="small-note">
        Réglage de démonstration. Un lit médicalisé réel nécessitera une
        validation de sécurité et des commandes physiques indépendantes.
      </p>
    </>
  );
}
