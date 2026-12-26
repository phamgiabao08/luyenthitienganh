import { firstQuestions } from "./base";
import { exam2Listening } from "./exam2-listening";
import { exam2Reading } from "./exam2-reading";
import { exam2Part1, exam2Part2 } from "./exam2-short";
import { exam3Listening, exam3Part1, exam3Part2 } from "./exam3-listening";
import { exam3Part5, exam3Reading } from "./exam3-reading";
import { firstGroups } from "./groups";
import { listeningGroups } from "./groups-listening";
import { readingGroups } from "./groups-reading";
import { part1Questions } from "./part1";
import { part2More } from "./part2";
import { part5More } from "./part5";
import { speakingQuestions } from "./speaking";
import { speakingMore } from "./speaking-more";
import { writingMore } from "./writing-more";

export type { Group } from "./groups";
export const groups = [...firstGroups, ...listeningGroups, ...readingGroups, ...exam2Listening, ...exam2Reading, ...exam3Listening, ...exam3Reading];
export const questions = [...part1Questions, ...firstQuestions, ...part5More, ...part2More, ...speakingQuestions, ...exam2Part1, ...exam2Part2, ...speakingMore, ...writingMore, ...exam3Part1, ...exam3Part2, ...exam3Part5];
