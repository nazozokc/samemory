import { stat, readdir, readFile } from "node:fs/promises";
import { ConfigDir } from "../constant/ConfigRead.ts";
import { join } from "node:path";
import {
  AgentMemorySchema,
  CategorySchema,
  type AgentMemory,
} from "../Globaltype.ts";

export const SearchData = async (): Promise<AgentMemory[]> => {
  const memoryRootDir = await ConfigDir();
  const rootEntries = await readdir(memoryRootDir, {
    encoding: "utf-8",
    withFileTypes: true,
  });
  const memories: AgentMemory[] = [];

  for (const rootEntry of rootEntries) {
    if (!rootEntry.isDirectory()) continue;
    const categoryParseResult = CategorySchema.safeParse(rootEntry.name);
    if (!categoryParseResult.success) continue;

    const categoryEntryNames = await readdir(join(memoryRootDir, rootEntry.name), "utf-8");
    for (const fileName of categoryEntryNames) {
      try {
        const filePath = join(memoryRootDir, rootEntry.name, fileName);
        const fileStat = await stat(filePath);
        if (!fileStat.isFile()) continue;
        const fileText = await readFile(filePath, "utf-8");
        const parsedJson = JSON.parse(fileText);
        const memoryParseResult = AgentMemorySchema.safeParse(parsedJson);

        if (!memoryParseResult.success) continue;

        memories.push(memoryParseResult.data);
      } catch (error) {
        continue;
      }
    }
  }

  return memories;
};
