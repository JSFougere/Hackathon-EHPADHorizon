import { type Command, validateCommand } from "./room";

export interface EquipmentAdapter {
  mode: "simulation" | "connected";
  execute(command: Command): Promise<Command>;
}

// Replace this adapter for MQTT or an authenticated API. A real adapter must
// await equipment acknowledgment and reject on timeout or unavailable devices.
export const simulatedEquipment: EquipmentAdapter = {
  mode: "simulation",
  async execute(command) {
    validateCommand(command);
    return command;
  },
};
