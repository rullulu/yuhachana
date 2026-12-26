import fs from "node:fs";
import path from "node:path";
import { COURSES } from "../data.js";
import { CHANA_COURSES } from "../chana-data.js";
import { YUHA_EXTRA_COURSES, YUHA_EXTRA_GRAMMAR } from "../yuha-extra-courses.js";
import { CHANA_EXTRA_COURSES, CHANA_EXTRA_GRAMMAR } from "../chana-extra-courses.js";
import { GRAMMAR_BY_LESSON, CHANA_GRAMMAR_BY_LESSON } from "../grammar-data.js";
import { normalizeSpeechKey, hashSpeechText } from "../english-audio.js";

function parseOutArg(argv) {
  const idx = argv.indexOf("--out");
  if (idx !== -1 && argv[idx + 1]) {
    return argv[idx + 1];
  }
  return null;
}

const byHash = new Map();
const byText = new Map();

function collect(raw) {
  const text = normalizeSpeechKey(raw);
  if (!text || !/[A-Za-z]/.test(text)) return;
  if (byText.has(text)) return;

  const hash = hashSpeechText(text);
  const existing = byHash.get(hash);
  if (existing && existing !== text) {
    throw new Error(`Hash collision detected for ${hash}: "${existing}" vs "${text}"`);
  }
  byHash.set(hash, text);
  byText.set(text, hash);
}

function scanCourses(courses) {
  for (const course of courses || []) {
    for (const lesson of course.lessons || []) {
      for (const item of lesson.items || []) {
        collect(item.en);
        collect(item.exampleEn);
      }
    }
  }
}

function scanGrammarMap(map) {
  for (const entry of Object.values(map || {})) {
    const questions = Array.isArray(entry) ? entry : (entry && entry.questions) || [];
    for (const q of questions) {
      collect(q.fullSentence);
    }
  }
}

scanCourses(COURSES);
scanCourses(CHANA_COURSES);
scanCourses(YUHA_EXTRA_COURSES);
scanCourses(CHANA_EXTRA_COURSES);
scanGrammarMap(GRAMMAR_BY_LESSON);
scanGrammarMap(CHANA_GRAMMAR_BY_LESSON);
scanGrammarMap(YUHA_EXTRA_GRAMMAR);
scanGrammarMap(CHANA_EXTRA_GRAMMAR);

const entries = Array.from(byHash.entries())
  .map(([hash, text]) => ({ hash, text }))
  .sort((a, b) => (a.hash < b.hash ? -1 : a.hash > b.hash ? 1 : 0));

const output = JSON.stringify(entries, null, 2) + "\n";
const outPath = parseOutArg(process.argv.slice(2));

if (outPath) {
  fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
  fs.writeFileSync(outPath, output, "utf8");
  console.error(`Extracted ${entries.length} unique English phrases (0 hash collisions) -> ${outPath}`);
} else {
  process.stdout.write(output);
}
