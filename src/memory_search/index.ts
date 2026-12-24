import Fuse from "fuse.js";
import { SearchData } from "./SearchData";
import type { SearchType } from "./type";
import type { AgentMemory } from "../Globaltype";

const fuseOptions = {
  keys: [
    { name: "category", weight: 2.0 },
    { name: "tags", weight: 1.5 },
    { name: "agent", weight: 0.5 },
    { name: "title", weight: 4.0 },
    { name: "summary", weight: 5.0 },
    { name: "content", weight: 5.0 },
  ],
};

let fuse: Fuse<AgentMemory> | undefined;

export const Search = async ({
  query,
  category,
  tags,
  limit,
}: SearchType): Promise<AgentMemory[] | undefined> => {
  if (!fuse) {
    const memories = await SearchData();
    fuse = new Fuse(memories, fuseOptions);
  }

  let results = fuse.search(query);

  if (results.length === 0) {
    return undefined;
  }

  if (category !== undefined) {
    results = results.filter((result) => result.item.category === category);
  }

  if (tags !== undefined) {
    results = results.filter((result) =>
      tags.every((tag) => result.item.tags.includes(tag)),
    );
  }

  return results.slice(0, limit ?? 30).map((result) => result.item);
};
