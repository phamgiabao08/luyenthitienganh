import { firstQuestions } from "./base";
import { part2More } from "./part2";
import { part5More } from "./part5";
import { speakingQuestions } from "./speaking";

export { groups, type Group } from "./groups";
export const questions = [...firstQuestions, ...part5More, ...part2More, ...speakingQuestions];
