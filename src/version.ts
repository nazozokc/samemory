import { readFile } from "node:fs/promises";

export const version = async (): Promise<string> => {
  const packageJsonGet = await readFile(
    new URL("../package.json", import.meta.url),
    "utf-8",
  );

  const packageJson = JSON.parse(packageJsonGet);

  return packageJson.version;
};
