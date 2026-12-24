import dmpBdsEth from "./dmp-bds-eth.js";
import dg from "./dg.js";
import arcMod from "./arc-mod.js";
import stoSec from "./sto-sec.js";
import diiDoc from "./dii-doc.js";
import rmdDwb from "./rmd-dwb.js";
import metDq from "./met-dq.js";

export const QUESTIONS = [...dmpBdsEth, ...dg, ...arcMod, ...stoSec, ...diiDoc, ...rmdDwb, ...metDq];
export const QUESTION_BY_ID = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
export const questionsOf = (topicId) => QUESTIONS.filter((q) => q.topic === topicId);

export const KIND_LABEL = {
  def: ["Konsep", "Concept"],
  case: ["Skenario", "Scenario"],
  ctx: ["Context Diagram", "Context Diagram"],
};
