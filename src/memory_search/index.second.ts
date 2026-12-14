import Fuse from "fuse.js";
import { SearchData } from "./SearchData";
import type { SearchType } from "./type";
import type { AgentMemory } from "../Globaltype";

const options = {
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
    const data = await SearchData();
    fuse = new Fuse(data, options);
  }
  const limited = limit ?? 30;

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

  return results.slice(0, limited).map((result) => result.item);
};
