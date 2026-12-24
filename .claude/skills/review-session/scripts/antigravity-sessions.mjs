// Antigravity CLI (`agy`) session layout, shared by the local picker and the
// cloud-VM source.
//
// Antigravity is a third transcript format, not a Gemini variant: it lives under
// `~/.gemini/antigravity-cli/`, but its rows (`step_index` / `source` / `type`
// / `content`) share nothing with Gemini CLI's `chats/session-*.jsonl`. Each
// conversation is a directory under `brain/<conversation-uuid>/`, and the full
// log — tool outputs included — is
// `brain/<uuid>/.system_generated/logs/transcript_full.jsonl` (a trimmed
// `transcript.jsonl` sits beside it and is deliberately not read). The
// conversation's workspace is not in the transcript; `history.jsonl` maps each
// `conversationId` to its `workspace`.

import { readdir, readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { eligibleStat } from "./find-last-session-helpers.mjs";

/** The full transcript's path below one conversation's brain directory. */
export const ANTIGRAVITY_TRANSCRIPT_TAIL = ".system_generated/logs/transcript_full.jsonl";

/** Project label for a conversation `history.jsonl` does not place in a workspace. */
export const ANTIGRAVITY_UNKNOWN_PROJECT = "unknown";

/** Whether a parsed record has the Antigravity CLI step shape. */
export function isAntigravityRecord(obj) {
  return (
    !!obj &&
    typeof obj === "object" &&
    Number.isInteger(obj.step_index) &&
    typeof obj.source === "string" &&
    typeof obj.type === "string"
  );
}

/**
 * The conversation uuid of an Antigravity transcript path — the brain directory
 * name — or null when `path` is not `…/brain/<uuid>/<ANTIGRAVITY_TRANSCRIPT_TAIL>`.
 */
export function antigravityConversationId(path) {
  const m = String(path ?? "").match(
    /\/brain\/([A-Za-z0-9-]+)\/\.system_generated\/logs\/transcript_full\.jsonl$/,
  );
  return m ? m[1] : null;
}

/**
 * `conversationId` → `workspace` from the raw text of Antigravity's
 * `history.jsonl`. Unparseable lines and rows missing either field are skipped;
 * the first workspace recorded for a conversation wins.
 */
export function parseAntigravityHistory(text) {
  const out = new Map();
  for (const line of String(text ?? "").split("\n")) {
    if (line.trim() === "") continue;
    let row;
    try {
      row = JSON.parse(line);
    } catch {
      continue;
    }
    const id = row?.conversationId;
    const ws = row?.workspace;
    if (typeof id !== "string" || id === "" || typeof ws !== "string" || ws === "") continue;
    if (!out.has(id)) out.set(id, ws);
  }
  return out;
}

/**
 * Enumerate a local Antigravity CLI directory (`~/.gemini/antigravity-cli`) as
 * projects, the shape `listClaudeProjects` / `listGeminiProjects` return: one
 * entry per workspace, each with its eligible sessions newest first. A
 * conversation with no history row is grouped under
 * {@link ANTIGRAVITY_UNKNOWN_PROJECT} rather than dropped. A missing directory
 * is an empty answer.
 */
export async function listAntigravityProjects(cliDir, { now = Date.now() } = {}) {
  const brainDir = join(cliDir, "brain");
  let ids;
  try {
    ids = await readdir(brainDir);
  } catch {
    return [];
  }
  let history = new Map();
  try {
    history = parseAntigravityHistory(await readFile(join(cliDir, "history.jsonl"), "utf8"));
  } catch {
    // No history file: every conversation lands under the unknown project.
  }
  const byWorkspace = new Map();
  for (const uuid of ids) {
    const path = join(brainDir, uuid, ANTIGRAVITY_TRANSCRIPT_TAIL);
    let st;
    try {
      st = await stat(path);
    } catch {
      continue;
    }
    if (!eligibleStat(st, { now })) continue;
    const workspace = history.get(uuid) ?? ANTIGRAVITY_UNKNOWN_PROJECT;
    if (!byWorkspace.has(workspace)) byWorkspace.set(workspace, []);
    byWorkspace.get(workspace).push({ source: "antigravity", path, uuid, mtimeMs: st.mtimeMs, size: st.size });
  }
  const out = [];
  for (const [workspace, sessions] of byWorkspace) {
    sessions.sort((a, b) => b.mtimeMs - a.mtimeMs);
    out.push({ source: "antigravity", dirName: workspace, dirPath: brainDir, readablePath: workspace, sessions });
  }
  return out;
}
