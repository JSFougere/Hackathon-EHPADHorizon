"use client";
import { useEffect, useRef, useState } from "react";
import { Mic, Square } from "lucide-react";
import { interpretVoice } from "@/lib/voice";
import type { RunCommand } from "./devices";
import { Icon } from "./ui";
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult:
    | ((e: {
        results: { [key: number]: { [key: number]: { transcript: string } } };
      }) => void)
    | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  abort(): void;
};
type SpeechWindow = Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};
const examples = [
  "Allumer la lumière",
  "Éteindre la lumière",
  "Fermer les volets",
  "Ouvrir les volets",
  "Augmenter le volume",
  "Consulter les activités",
  "Demander de l’aide",
];
export function Voice({
  command,
  tvOn,
  showActivities,
}: {
  command: RunCommand;
  tvOn: boolean;
  showActivities: () => void;
}) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState(
    "Touchez une phrase pour essayer, ou utilisez le microphone.",
  );
  const recognition = useRef<Recognition | null>(null);
  useEffect(() => {
    const w = window as SpeechWindow;
    setSupported(!!(w.SpeechRecognition || w.webkitSpeechRecognition));
    return () => {
      if (recognition.current) {
        recognition.current.onresult = null;
        recognition.current.onend = null;
        recognition.current.onerror = null;
        recognition.current.abort();
      }
    };
  }, []);
  async function run(phrase: string) {
    const action = interpretVoice(phrase);
    if (!action) {
      setMessage(
        `« ${phrase} » : je n’ai pas compris. Essayez l’une des phrases ci-dessous.`,
      );
      return;
    }
    if ("service" in action) {
      showActivities();
      return;
    }
    if (action.command.type === "tv.volume" && !tvOn) {
      setMessage(
        "La télévision est éteinte. Allumez-la depuis l’accueil pour régler son volume.",
      );
      return;
    }
    const ok = await command(action.command, action.message);
    setMessage(
      ok
        ? action.message
        : "La commande n’a pas abouti. Utilisez les commandes tactiles.",
    );
  }
  function start() {
    try {
      const w = window as SpeechWindow;
      const Constructor = w.SpeechRecognition || w.webkitSpeechRecognition;
      if (!Constructor) return;
      const instance = new Constructor();
      recognition.current = instance;
      instance.lang = "fr-FR";
      instance.continuous = false;
      instance.interimResults = false;
      instance.onresult = (e) => {
        void run(e.results[0][0].transcript);
      };
      instance.onend = () => setListening(false);
      instance.onerror = (e) => {
        setListening(false);
        setMessage(
          e.error === "not-allowed"
            ? "Le microphone n’est pas autorisé. Les phrases tactiles restent disponibles."
            : "L’écoute est indisponible. Touchez une phrase pour continuer.",
        );
      };
      instance.start();
      setListening(true);
      setMessage("Je vous écoute… Dites une des phrases ci-dessous.");
    } catch {
      setListening(false);
      setMessage(
        "Le microphone est indisponible. Touchez une phrase pour continuer.",
      );
    }
  }
  return (
    <>
      <p className="modal-intro">
        Parlez naturellement, ou touchez simplement la phrase de votre choix.
      </p>
      <button
        className="voice-start primary-button"
        disabled={!supported}
        onClick={() => {
          if (listening) {
            recognition.current?.abort();
            setListening(false);
            setMessage("L’écoute est arrêtée.");
          } else start();
        }}
      >
        <Icon as={listening ? Square : Mic} />
        {listening ? "Arrêter l’écoute" : "Activer le microphone"}
      </button>
      {!supported && (
        <p className="info-note">
          La reconnaissance vocale n’est pas disponible dans ce navigateur.
          Toutes les phrases ci-dessous fonctionnent au toucher.
        </p>
      )}
      <p className="voice-feedback" role="status" aria-live="polite">
        {message}
      </p>
      <div className="voice-examples">
        {examples.map((phrase) => (
          <button key={phrase} onClick={() => void run(phrase)}>
            <Icon as={Mic} size={20} />
            {phrase}
          </button>
        ))}
      </div>
      <p className="small-note">
        Le microphone ne s’active qu’à votre demande. Selon le navigateur, la
        reconnaissance peut transmettre l’audio à son fournisseur et nécessiter
        Internet. L’application ne conserve aucun enregistrement.
      </p>
    </>
  );
}
