export const limits = {
  temperature: { min: 18, max: 26 },
  bed: { back: 70, legs: 40 },
};
export const channels = [
  "France 2",
  "France 3",
  "France 5",
  "Arte",
  "TF1",
  "M6",
];
export type Equipment = "light" | "tv" | "blinds" | "temperature" | "bed";
export type RoomState = {
  light: { on: boolean; brightness: number };
  tv: { on: boolean; volume: number; channel: number; muted: boolean };
  blinds: { position: number; target: number | null };
  temperature: { current: number; target: number };
  bed: { back: number; legs: number };
  call: boolean;
  available: Record<Equipment, boolean>;
};
export type Command =
  | { type: "light.power"; on: boolean }
  | { type: "light.brightness"; delta: number }
  | { type: "tv.power"; on: boolean }
  | { type: "tv.volume"; delta: number }
  | { type: "tv.channel"; channel: number }
  | { type: "tv.mute" }
  | { type: "blinds.move"; target: number }
  | { type: "blinds.stop" }
  | { type: "blinds.tick" }
  | { type: "temperature.change"; delta: number }
  | { type: "bed.back" | "bed.legs"; delta: number }
  | { type: "bed.preset"; preset: "rest" | "read" | "flat" }
  | { type: "call.request" | "call.cancel" };

export const initialRoom: RoomState = {
  light: { on: true, brightness: 60 },
  tv: { on: false, volume: 30, channel: 0, muted: false },
  blinds: { position: 65, target: null },
  temperature: { current: 21.5, target: 22 },
  bed: { back: 15, legs: 0 },
  call: false,
  available: {
    light: true,
    tv: true,
    blinds: true,
    temperature: true,
    bed: true,
  },
};

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

// Commands are validated at the boundary, including callers outside TypeScript.
export function validateCommand(command: Command): void {
  if (!command || typeof command.type !== "string")
    throw new Error("Commande non reconnue.");
  if (
    "delta" in command &&
    (!Number.isFinite(command.delta) ||
      ![-20, -10, -5, -1, 1, 5, 10, 20].includes(command.delta))
  ) {
    throw new Error("Réglage non autorisé.");
  }
  switch (command.type) {
    case "light.power":
    case "tv.power":
      if (typeof command.on !== "boolean")
        throw new Error("État non autorisé.");
      break;
    case "light.brightness":
    case "tv.volume":
    case "temperature.change":
    case "bed.back":
    case "bed.legs":
      if (!("delta" in command) || !Number.isFinite(command.delta))
        throw new Error("Réglage manquant.");
      break;
    case "tv.channel":
      if (
        !Number.isInteger(command.channel) ||
        command.channel < 0 ||
        command.channel >= channels.length
      )
        throw new Error("Chaîne non autorisée.");
      break;
    case "blinds.move":
      if (![0, 100].includes(command.target))
        throw new Error("Position non autorisée.");
      break;
    case "bed.preset":
      if (!["rest", "read", "flat"].includes(command.preset))
        throw new Error("Position non autorisée.");
      break;
    case "tv.mute":
    case "blinds.stop":
    case "blinds.tick":
    case "call.request":
    case "call.cancel":
      break;
    default:
      throw new Error("Commande non reconnue.");
  }
}

export function applyCommand(state: RoomState, command: Command): RoomState {
  validateCommand(command);
  const equipment = command.type.split(".")[0] as Equipment;
  if (equipment in state.available && !state.available[equipment])
    throw new Error("Cet équipement est indisponible. Réessayez plus tard.");
  switch (command.type) {
    case "light.power":
      return { ...state, light: { ...state.light, on: command.on } };
    case "light.brightness":
      return {
        ...state,
        light: {
          on: true,
          brightness: clamp(state.light.brightness + command.delta, 20, 100),
        },
      };
    case "tv.power":
      return { ...state, tv: { ...state.tv, on: command.on } };
    case "tv.volume":
      return {
        ...state,
        tv: {
          ...state.tv,
          volume: clamp(state.tv.volume + command.delta, 0, 100),
          muted: false,
        },
      };
    case "tv.channel":
      return {
        ...state,
        tv: {
          ...state.tv,
          channel: command.channel,
        },
      };
    case "tv.mute":
      return { ...state, tv: { ...state.tv, muted: !state.tv.muted } };
    case "blinds.move":
      return { ...state, blinds: { ...state.blinds, target: command.target } };
    case "blinds.stop":
      return { ...state, blinds: { ...state.blinds, target: null } };
    case "blinds.tick": {
      if (state.blinds.target === null) return state;
      const { position, target } = state.blinds;
      const next =
        position +
        Math.sign(target - position) * Math.min(5, Math.abs(target - position));
      return {
        ...state,
        blinds: { position: next, target: next === target ? null : target },
      };
    }
    case "temperature.change":
      return {
        ...state,
        temperature: {
          ...state.temperature,
          target: clamp(
            state.temperature.target + command.delta,
            limits.temperature.min,
            limits.temperature.max,
          ),
        },
      };
    case "bed.back":
      return {
        ...state,
        bed: {
          ...state.bed,
          back: clamp(state.bed.back + command.delta, 0, limits.bed.back),
        },
      };
    case "bed.legs":
      return {
        ...state,
        bed: {
          ...state.bed,
          legs: clamp(state.bed.legs + command.delta, 0, limits.bed.legs),
        },
      };
    case "bed.preset":
      return {
        ...state,
        bed:
          command.preset === "read"
            ? { back: 55, legs: 10 }
            : command.preset === "rest"
              ? { back: 15, legs: 15 }
              : { back: 0, legs: 0 },
      };
    case "call.request":
      return { ...state, call: true };
    case "call.cancel":
      return { ...state, call: false };
  }
}
