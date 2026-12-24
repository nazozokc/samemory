import { readFile } from "node:fs/promises";

export const version = async (): Promise<string> => {
  const packageJsonText = await readFile(
    new URL("../package.json", import.meta.url),
    "utf-8",
  );

  const parsedPackageJson = JSON.parse(packageJsonText);

  return parsedPackageJson.version;
};
