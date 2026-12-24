import { readFile } from "node:fs\/promises";
import { ConfigDefault } from "./ConfigDefault.ts";
import { type ConfigType, ConfigTypeSchema } from "./ConfigType.ts";
import { CONFIG_DIR } from "./app.ts";
import { isAbsolute } from "node:path";

export const ConfigDir = async (): Promise<ConfigType["dir"]> => {
  try {
    const configText = await readFile(CONFIG_DIR, "utf-8");
    const configParseResult = ConfigTypeSchema.safeParse(JSON.parse(configText));

    if (configParseResult.error) return ConfigDefault.dir;

    if (!isAbsolute(configParseResult.data.dir)) return ConfigDefault.dir;
    return configParseResult.data.dir;
  } catch (error) {
    return ConfigDefault.dir;
  }
};
