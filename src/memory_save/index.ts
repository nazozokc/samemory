import { join } from "node:path";
import { writeFile, rename, mkdir } from "node:fs/promises";
import { type AgentMemorySave, AgentMemorySaveSchema } from "./type.ts";
import { type AgentMemory, AgentMemorySchema } from "../Globaltype.ts";
import { ConfigDir } from "../constant/ConfigRead.ts";
import { randomUUIDv7 } from "node:crypto";

export const writeMemoryFile = async ({
  category,
  tags,
  agent,
  title,
  summary,
  content,
}: AgentMemorySave): Promise<AgentMemory["id"] | undefined> => {
  const saveInput = {
    category,
    tags,
    agent,
    title,
    summary,
    content,
  };
  const saveInputParseResult = AgentMemorySaveSchema.safeParse(saveInput);

  if (!saveInputParseResult.success) {
    throw new Error();
  }

  const newMemory: AgentMemory = {
    id: randomUUIDv7(),
    created: new Date().toISOString(),
    ...saveInputParseResult.data,
  };

  const memoryParseResult = AgentMemorySchema.safeParse(newMemory);

  if (!memoryParseResult.success) {
    throw new Error();
  }

  const savedCategory: AgentMemorySave["category"] = memoryParseResult.data.category;

  const tempFilePath = join(
    await ConfigDir(),
    savedCategory,
    `${memoryParseResult.data.id}.json.tmp`,
  );

  const memoryFilePath = join(
    await ConfigDir(),
    savedCategory,
    `${memoryParseResult.data.id}.json`,
  );

  try {
    const categoryDir = join(await ConfigDir(), savedCategory);
    await mkdir(categoryDir, { recursive: true });
    const memoryJson = JSON.stringify(memoryParseResult.data, null, 2);
    await writeFile(tempFilePath, memoryJson, "utf-8");
    await rename(tempFilePath, memoryFilePath);
    return newMemory.id;
  } catch (error) {
    return undefined;
  }
};
