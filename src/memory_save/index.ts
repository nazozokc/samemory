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
  const data = {
    category,
    tags,
    agent,
    title,
    summary,
    content,
  };
  const SaveSchema = AgentMemorySaveSchema.safeParse(data);

  if (!SaveSchema.success) {
    throw new Error();
  }

  const savedata: AgentMemory = {
    id: randomUUIDv7(),
    created: new Date().toISOString(),
    ...SaveSchema.data,
  };

  const SchemaCheck = AgentMemorySchema.safeParse(savedata);

  if (!SchemaCheck.success) {
    throw new Error();
  }

  const categories: AgentMemorySave["category"] = SchemaCheck.data.category;

  const directoryTemp = join(
    await ConfigDir(),
    categories,
    `${SchemaCheck.data.id}.json.tmp`,
  );

  const directory = join(
    await ConfigDir(),
    categories,
    `${SchemaCheck.data.id}.json`,
  );

  try {
    const mkcategory = join(await ConfigDir(), categories);
    await mkdir(mkcategory, { recursive: true });
    const stringify = JSON.stringify(SchemaCheck.data, null, 2);
    await writeFile(directoryTemp, stringify, "utf-8");
    await rename(directoryTemp, directory);
    return savedata.id;
  } catch (error) {
    return undefined;
  }
};
