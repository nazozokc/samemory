import { stat, readdir, readFile } from "node:fs/promises";
import { ConfigDir } from "../constant/ConfigRead.ts";
import { join } from "node:path";
import {
  AgentMemorySchema,
  CategorySchema,
  type AgentMemory,
} from "../Globaltype.ts";

export const SearchData = async (): Promise<AgentMemory[]> => {
  const dir = await ConfigDir();
  const readmemoryDir = await readdir(dir, {
    encoding: "utf-8",
    withFileTypes: true,
  });
  const res: AgentMemory[] = [];

  for (const memoryDir of readmemoryDir) {
    if (!memoryDir.isDirectory()) continue;
    const memoryDirParse = CategorySchema.safeParse(memoryDir.name);
    if (!memoryDirParse.success) continue;

    const categoryreadDir = await readdir(join(dir, memoryDir.name), "utf-8");

    for (const categoryDir of categoryreadDir) {
      const filePath = join(dir, memoryDir.name, categoryDir);
      const check = await stat(filePath);
      if (!check.isFile()) continue;
      const FileRead = await readFile(filePath, "utf-8");
      const filesafeparse = AgentMemorySchema.safeParse(JSON.parse(FileRead));

      if (!filesafeparse.success) continue;

      res.push(filesafeparse.data);
    }
  }

  return res;
};
