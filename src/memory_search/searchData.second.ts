import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { CategorySchema, type AgentMemory } from "../Globaltype";
import { ConfigDir } from "../constant/ConfigRead";

export const SearchData = async (): Promise<AgentMemory[]> => {
  const dir = await ConfigDir();
  const readMemoryDir = await readdir(dir, {
    encoding: "utf-8",
    withFileTypes: true,
  });

  const res: AgentMemory[] = [];

  const memoryDirFilter = readMemoryDir.filter(
    (dir) => dir.isDirectory() && dir.name.endsWith(".json"),
  );

  const memDirFilterSchema = CategorySchema.safeParse(memoryDirFilter);

  if (memDirFilterSchema.success) {
  }
};
