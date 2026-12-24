import { readdir, readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { ConfigDir } from "../constant/ConfigRead.ts";
import {
  AgentMemorySchema,
  type AgentMemory,
  type Category,
} from "../Globaltype.ts";

export const getFile = async (id: string): Promise<AgentMemory | undefined> => {
  const categoryNames: AgentMemory["category"][] = [
    "lessons",
    "patterns",
    "context",
    "commands",
    "preferences",
  ];
  const memoryRootDir = join(await ConfigDir());
  const entryNames = await readdir(memoryRootDir, "utf-8");
  const isCategory = (value: string): value is Category => {
    return categoryNames.some((category) => category === value);
  };

  for (const entryName of entryNames) {
    const entryStat = await stat(join(await ConfigDir(), entryName));
    if (!entryStat.isDirectory()) continue;
    if (!isCategory(entryName)) continue;

    const categoryDir = join(await ConfigDir(), entryName);
    const categoryEntryNames = await readdir(categoryDir, "utf-8");
    if (!categoryEntryNames.includes(`${id}.json`)) continue;
    const memoryFilePath = join(await ConfigDir(), entryName, `${id}.json`);
    const memoryFileText = await readFile(memoryFilePath, "utf-8");

    const memoryParseResult = AgentMemorySchema.safeParse(JSON.parse(memoryFileText));
    if (!memoryParseResult.success) continue;

    return memoryParseResult.data;
  }

  return undefined;
};
