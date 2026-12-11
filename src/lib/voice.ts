import type { Command } from "./room";
export type VoiceAction =
  { command: Command; message: string } | { service: "activites" };
export function interpretVoice(text: string): VoiceAction | null {
  const phrase = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[.!?,]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const map: Record<string, VoiceAction> = {
    "allumer la lumiere": {
      command: { type: "light.power", on: true },
      message: "La lumière est allumée.",
    },
    "eteindre la lumiere": {
      command: { type: "light.power", on: false },
      message: "La lumière est éteinte.",
    },
    "fermer les volets": {
      command: { type: "blinds.move", target: 0 },
      message: "Les volets se ferment.",
    },
    "ouvrir les volets": {
      command: { type: "blinds.move", target: 100 },
      message: "Les volets s’ouvrent.",
    },
    "augmenter le volume": {
      command: { type: "tv.volume", delta: 10 },
      message: "Le volume a augmenté.",
    },
    "consulter les activites": { service: "activites" },
    "demander de l'aide": {
      command: { type: "call.request" },
      message: "Demande simulée enregistrée. Aucun soignant n’a été contacté.",
    },
    "demander de l’aide": {
      command: { type: "call.request" },
      message: "Demande simulée enregistrée. Aucun soignant n’a été contacté.",
    },
  };
  return map[phrase] || null;
}
