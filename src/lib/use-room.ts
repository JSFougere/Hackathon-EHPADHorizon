"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { applyCommand, initialRoom, type Command } from "./room";
import { simulatedEquipment } from "./equipment";
import {
  defaultPreferences,
  parsePreferences,
  preferenceKey,
  type Preferences,
} from "./preferences";

export function useRoom() {
  const [room, setRoom] = useState(initialRoom);
  const roomRef = useRef(initialRoom);
  const [preferences, setPreferences] = useState(defaultPreferences);
  const [ready, setReady] = useState(false);
  const [feedback, setFeedback] = useState(
    "Bienvenue. Votre chambre est prête.",
  );
  const [error, setError] = useState("");
  const audioRef = useRef<AudioContext | null>(null);
  useEffect(() => {
    try {
      setPreferences(parsePreferences(localStorage.getItem(preferenceKey)));
    } catch {
      /* Defaults work without storage. */
    }
    setReady(true);
    return () => {
      void audioRef.current?.close();
    };
  }, []);
  const updatePreferences = useCallback((next: Preferences) => {
    setPreferences(next);
    try {
      localStorage.setItem(preferenceKey, JSON.stringify(next));
    } catch {
      setError(
        "Les préférences sont appliquées pour cette visite, mais leur sauvegarde est indisponible.",
      );
    }
  }, []);
  const command = useCallback(
    async (action: Command, message?: string) => {
      try {
        // Start audio from the touch gesture, before awaiting the adapter.
        if (preferences.sounds && message) {
          try {
            const ctx = (audioRef.current ??= new AudioContext());
            void ctx.resume();
            const tone = ctx.createOscillator(),
              gain = ctx.createGain();
            tone.frequency.value = 520;
            gain.gain.setValueAtTime(0.06, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(
              0.001,
              ctx.currentTime + 0.12,
            );
            tone.connect(gain);
            gain.connect(ctx.destination);
            tone.start();
            tone.stop(ctx.currentTime + 0.13);
          } catch {
            /* Visual feedback remains available. */
          }
        }
        const accepted = await simulatedEquipment.execute(action);
        const next = applyCommand(roomRef.current, accepted);
        roomRef.current = next;
        setRoom(next);
        setError("");
        if (message) setFeedback(message);
        return true;
      } catch (e) {
        setError(
          e instanceof Error
            ? e.message
            : "La commande n’a pas abouti. Veuillez réessayer.",
        );
        return false;
      }
    },
    [preferences.sounds],
  );
  useEffect(() => {
    if (room.blinds.target === null) return;
    const timer = setInterval(() => {
      void command({ type: "blinds.tick" });
    }, 250);
    return () => clearInterval(timer);
  }, [room.blinds.target, command]);
  return {
    room,
    command,
    preferences,
    updatePreferences,
    ready,
    feedback,
    setFeedback,
    error,
  };
}
