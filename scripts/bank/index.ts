import { firstQuestions } from "./base";
import { firstGroups } from "./groups";
import { listeningGroups } from "./groups-listening";
import { readingGroups } from "./groups-reading";
import { part1Questions } from "./part1";
import { part2More } from "./part2";
import { part5More } from "./part5";
import { speakingQuestions } from "./speaking";

export type { Group } from "./groups";
export const groups = [...firstGroups, ...listeningGroups, ...readingGroups];
export const questions = [...part1Questions, ...firstQuestions, ...part5More, ...part2More, ...speakingQuestions];
