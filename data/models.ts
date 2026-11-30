import type { Model } from "@/data/types";
import { PART1 } from "@/data/models/part1";
import { PART2 } from "@/data/models/part2";
import { PART3 } from "@/data/models/part3";

export const MODELS: Model[] = [...PART1, ...PART2, ...PART3];
