"use client";
import {
  Lamp,
  Tv,
  Blinds,
  Thermometer,
  VolumeX,
  Volume2,
  Square,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import { channels, limits, type RoomState, type Command } from "@/lib/room";
import { Icon, PowerButtons, Stepper } from "./ui";
export type RunCommand = (
  command: Command,
  message?: string,
) => Promise<boolean>;

function Title({
  icon,
  children,
}: {
  icon: typeof Lamp;
  children: React.ReactNode;
}) {
  return (
    <div className="card-heading">
      <span className="device-icon">
        <Icon as={icon} />
      </span>
      <h2>{children}</h2>
    </div>
  );
}
function Unavailable({ show }: { show: boolean }) {
  return show ? (
    <p className="unavailable" role="alert">
      Équipement indisponible
    </p>
  ) : null;
}
export function Devices({
  room,
  command,
}: {
  room: RoomState;
  command: RunCommand;
}) {
  const { light, tv, blinds, temperature, available } = room;
  return (
    <section className="device-grid" aria-label="Les commandes de ma chambre">
      <article className={`device-card light-card ${light.on ? "is-on" : ""}`}>
        <Title icon={Lamp}>Lumière</Title>
        <Unavailable show={!available.light} />
        <div className="device-display light-display">
          <span className="lamp-glow" aria-hidden="true">
            <Lamp size={58} strokeWidth={1.4} />
          </span>
          <div>
            <strong>{light.on ? "Allumée" : "Éteinte"}</strong>
            <span>
              {light.on
                ? `Luminosité à ${light.brightness} %`
                : "Un peu de douceur"}
            </span>
          </div>
        </div>
        <PowerButtons
          on={light.on}
          label="Lumière"
          disabled={!available.light}
          onChange={(on) =>
            void command(
              { type: "light.power", on },
              on ? "La lumière est allumée." : "La lumière est éteinte.",
            )
          }
        />
        <div className="control-label">Luminosité</div>
        <Stepper
          label="la luminosité"
          value={`${light.brightness} %`}
          minDisabled={!available.light || !light.on || light.brightness <= 20}
          maxDisabled={!available.light || !light.on || light.brightness >= 100}
          onMinus={() =>
            void command(
              { type: "light.brightness", delta: -20 },
              "La luminosité a diminué.",
            )
          }
          onPlus={() =>
            void command(
              { type: "light.brightness", delta: 20 },
              "La luminosité a augmenté.",
            )
          }
        />
      </article>
      <article className="device-card tv-card">
        <Title icon={Tv}>Télévision</Title>
        <Unavailable show={!available.tv} />
        <div className={`tv-display ${tv.on ? "playing" : ""}`}>
          <div className="tv-channel">
            <strong>{tv.on ? channels[tv.channel] : "Éteinte"}</strong>
            <span>{tv.on ? "Bonne séance !" : "À vous de choisir"}</span>
          </div>
          <button
            className="mute-button"
            disabled={!tv.on || !available.tv}
            aria-label={tv.muted ? "Remettre le son" : "Couper le son"}
            aria-pressed={tv.muted}
            onClick={() =>
              void command(
                { type: "tv.mute" },
                tv.muted ? "Le son est rétabli." : "Le son est coupé.",
              )
            }
          >
            <Icon as={tv.muted ? Volume2 : VolumeX} size={20} />
            {tv.muted ? "Remettre" : "Couper"}
          </button>
        </div>
        <PowerButtons
          on={tv.on}
          label="Télévision"
          disabled={!available.tv}
          onChange={(on) =>
            void command(
              { type: "tv.power", on },
              on ? "La télévision est allumée." : "La télévision est éteinte.",
            )
          }
        />
        <label className="channel-picker">
          <span>Choisir ma chaîne</span>
          <span className="channel-select">
            <select
              value={tv.channel}
              disabled={!tv.on || !available.tv}
              onChange={(event) => {
                const channel = Number(event.currentTarget.value);
                void command(
                  { type: "tv.channel", channel },
                  `Vous regardez ${channels[channel]}.`,
                );
              }}
            >
              {channels.map((channel, index) => (
                <option key={channel} value={index}>
                  {channel}
                </option>
              ))}
            </select>
            <Icon as={ChevronDown} size={24} />
          </span>
        </label>
        <Stepper
          label="le volume"
          value={
            <>
              <Icon as={tv.muted ? VolumeX : Volume2} size={20} />{" "}
              {tv.muted ? "Muet" : `${tv.volume} %`}
            </>
          }
          minDisabled={!tv.on || !available.tv || tv.volume <= 0}
          maxDisabled={!tv.on || !available.tv || tv.volume >= 100}
          onMinus={() =>
            void command(
              { type: "tv.volume", delta: -10 },
              "Le volume a diminué.",
            )
          }
          onPlus={() =>
            void command(
              { type: "tv.volume", delta: 10 },
              "Le volume a augmenté.",
            )
          }
        />
      </article>
      <article className="device-card blinds-card">
        <Title icon={Blinds}>Volets</Title>
        <Unavailable show={!available.blinds} />
        <div className="blinds-display">
          <div className="window-art" aria-hidden="true">
            <div className="outside-tree" />
            <div
              className="shutter"
              style={{ height: `${100 - blinds.position}%` }}
            />
            <div className="window-bar" />
          </div>
          <div className="blind-state">
            <strong>
              {blinds.target !== null
                ? blinds.target === 100
                  ? "Ouverture…"
                  : "Fermeture…"
                : blinds.position === 0
                  ? "Fermés"
                  : blinds.position === 100
                    ? "Ouverts"
                    : "Entrouverts"}
            </strong>
            <span>Ouverts à {blinds.position} %</span>
          </div>
        </div>
        <div className="blinds-actions">
          <button
            disabled={!available.blinds || blinds.position === 100}
            onClick={() =>
              void command(
                { type: "blinds.move", target: 100 },
                "Les volets s’ouvrent.",
              )
            }
          >
            <Icon as={ChevronUp} size={23} /> Ouvrir
          </button>
          <button
            disabled={!available.blinds || blinds.position === 0}
            onClick={() =>
              void command(
                { type: "blinds.move", target: 0 },
                "Les volets se ferment.",
              )
            }
          >
            <Icon as={ChevronDown} size={23} /> Fermer
          </button>
        </div>
        <button
          className="stop-button"
          disabled={!available.blinds || blinds.target === null}
          onClick={() =>
            void command({ type: "blinds.stop" }, "Les volets sont arrêtés.")
          }
        >
          <Icon as={Square} size={18} /> Arrêter
        </button>
      </article>
      <article className="device-card temperature-card">
        <Title icon={Thermometer}>Température</Title>
        <Unavailable show={!available.temperature} />
        <div className="temperature-display">
          <span>Dans votre chambre</span>
          <strong>
            {temperature.current.toLocaleString("fr-FR")}
            <small>°C</small>
          </strong>
        </div>
        <div className="control-label">Je souhaite</div>
        <Stepper
          label="la température"
          value={`${temperature.target} °C`}
          minDisabled={
            !available.temperature ||
            temperature.target <= limits.temperature.min
          }
          maxDisabled={
            !available.temperature ||
            temperature.target >= limits.temperature.max
          }
          onMinus={() =>
            void command(
              { type: "temperature.change", delta: -1 },
              "La température souhaitée a diminué.",
            )
          }
          onPlus={() =>
            void command(
              { type: "temperature.change", delta: 1 },
              "La température souhaitée a augmenté.",
            )
          }
        />
        <p className="temperature-note">
          Réglable de {limits.temperature.min} à {limits.temperature.max} °C
        </p>
      </article>
    </section>
  );
}
