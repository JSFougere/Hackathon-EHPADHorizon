import test from "node:test";
import assert from "node:assert/strict";
import {
  applyCommand,
  initialRoom,
  channels,
  type Command,
} from "../src/lib/room";
import { simulatedEquipment } from "../src/lib/equipment";
import { parsePreferences } from "../src/lib/preferences";
import { interpretVoice } from "../src/lib/voice";

test("les commandes bornent température, luminosité, volume et lit sans modifier l’état initial", () => {
  let state = initialRoom;
  for (let i = 0; i < 30; i++) {
    state = applyCommand(state, { type: "temperature.change", delta: 1 });
    state = applyCommand(state, { type: "light.brightness", delta: 20 });
    state = applyCommand(state, { type: "tv.volume", delta: 10 });
    state = applyCommand(state, { type: "bed.back", delta: 5 });
    state = applyCommand(state, { type: "bed.legs", delta: 5 });
  }
  assert.equal(state.temperature.target, 26);
  assert.equal(state.light.brightness, 100);
  assert.equal(state.tv.volume, 100);
  assert.deepEqual(state.bed, { back: 70, legs: 40 });
  for (let i = 0; i < 30; i++) {
    state = applyCommand(state, { type: "temperature.change", delta: -1 });
    state = applyCommand(state, { type: "light.brightness", delta: -20 });
    state = applyCommand(state, { type: "tv.volume", delta: -10 });
    state = applyCommand(state, { type: "bed.back", delta: -5 });
    state = applyCommand(state, { type: "bed.legs", delta: -5 });
  }
  assert.equal(state.temperature.target, 18);
  assert.equal(state.light.brightness, 20);
  assert.equal(state.tv.volume, 0);
  assert.deepEqual(state.bed, { back: 0, legs: 0 });
  assert.equal(initialRoom.temperature.target, 22);
  assert.equal(initialRoom.light.brightness, 60);
});
test("les volets s’arrêtent, peuvent changer de direction et atteignent leur cible", () => {
  let state = applyCommand(initialRoom, { type: "blinds.move", target: 100 });
  state = applyCommand(state, { type: "blinds.tick" });
  assert.equal(state.blinds.position, 70);
  state = applyCommand(state, { type: "blinds.stop" });
  assert.deepEqual(applyCommand(state, { type: "blinds.tick" }).blinds, {
    position: 70,
    target: null,
  });
  state = applyCommand(state, { type: "blinds.move", target: 0 });
  for (let i = 0; i < 30; i++)
    state = applyCommand(state, { type: "blinds.tick" });
  assert.deepEqual(state.blinds, { position: 0, target: null });
});
test("sélection directe d’une chaîne et désactivation du mode muet lors d’un réglage de volume", () => {
  let state = applyCommand(initialRoom, {
    type: "tv.channel",
    channel: channels.length - 1,
  });
  assert.equal(state.tv.channel, channels.length - 1);
  state = applyCommand(state, { type: "tv.channel", channel: 0 });
  assert.equal(state.tv.channel, 0);
  state = applyCommand(state, { type: "tv.mute" });
  assert.equal(state.tv.muted, true);
  state = applyCommand(state, { type: "tv.volume", delta: 10 });
  assert.equal(state.tv.muted, false);
});
test("équipement indisponible : la commande échoue explicitement", () => {
  assert.throws(
    () =>
      applyCommand(
        {
          ...initialRoom,
          available: { ...initialRoom.available, light: false },
        },
        { type: "light.power", on: false },
      ),
    /indisponible/,
  );
  assert.equal(initialRoom.light.on, true);
});
test("les commandes malformées ou inconnues sont rejetées", async () => {
  for (const command of [
    { type: "temperature.change", delta: NaN },
    { type: "temperature.change" },
    { type: "bed.preset", preset: "unsafe" },
    { type: "blinds.move", target: 99 },
    { type: "light.power", on: "yes" },
    { type: "tv.channel", channel: -1 },
    { type: "tv.channel", channel: channels.length },
    { type: "tv.channel", channel: 1.5 },
    { type: "tv.channel", channel: "2" },
    { type: "tv.channel" },
    { type: "unknown" },
  ]) {
    await assert.rejects(simulatedEquipment.execute(command as Command));
  }
});
test("la demande d’appel est annulable et ne dépend pas du réseau", async () => {
  let state = applyCommand(
    initialRoom,
    await simulatedEquipment.execute({ type: "call.request" }),
  );
  assert.equal(simulatedEquipment.mode, "simulation");
  assert.equal(state.call, true);
  state = applyCommand(state, { type: "call.cancel" });
  assert.equal(state.call, false);
});
test("les préférences corrompues ou de forme inconnue ne cassent pas l’interface", () => {
  assert.equal(parsePreferences("oops").contrast, false);
  assert.equal(parsePreferences("null").largeText, false);
  assert.deepEqual(
    parsePreferences(
      '{"contrast":true,"sounds":"true","hidden":["proches","call","temperature"]}',
    ),
    {
      contrast: true,
      sounds: false,
      largeText: false,
      reducedMotion: false,
      hidden: ["proches"],
    },
  );
});
test("la voix ne déclenche que les phrases explicites autorisées", () => {
  assert.deepEqual(interpretVoice("Éteindre la lumière."), {
    command: { type: "light.power", on: false },
    message: "La lumière est éteinte.",
  });
  assert.equal(interpretVoice("ne pas éteindre la lumière"), null);
  assert.equal(interpretVoice("je ne veux pas demander de l’aide"), null);
  assert.deepEqual(interpretVoice("Consulter les activités"), {
    service: "activites",
  });
});
