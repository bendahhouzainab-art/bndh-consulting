// Antigravity CLI transcript rows → the shared review-session message shape.
//
// One `transcript_full.jsonl` line is one step:
//   {"step_index":0,"source":"USER_EXPLICIT","type":"USER_INPUT","status":"DONE",
//    "created_at":"…","content":"<USER_REQUEST>\n…"}
//   {"step_index":55,"source":"MODEL","type":"PLANNER_RESPONSE","status":"DONE",
//    "created_at":"…","content":"…","thinking":"…", …token counts}
// and every other `type` (`GENERIC`, …) is a tool step whose `content` is the
// tool's output. A tool step whose `status` is not `DONE` is reported as an
// error, which is what the `errors` section lists.

import { isAntigravityRecord } from './antigravity-sessions.mjs';
import { detectFormatFromPath, detectFormatFromRecords, truncate } from './extract-session-helpers.mjs';

/**
 * Whether a transcript is Antigravity's: the path decides when it is
 * conclusive, otherwise the first parseable line's shape. Unparseable lines
 * are skipped; no parseable line means not Antigravity.
 */
export function isAntigravityTranscript(file, lines) {
  const fromPath = detectFormatFromPath(file);
  if (fromPath !== null) return fromPath === 'antigravity';
  for (const line of lines) {
    try {
      return detectFormatFromRecords([JSON.parse(line)]) === 'antigravity';
    } catch {
      continue;
    }
  }
  return false;
}

/**
 * The human part of a `USER_INPUT` step: the body of its `<USER_REQUEST>`
 * wrapper when it has one (anything outside it is harness-attached context),
 * otherwise the whole content.
 */
export function antigravityUserText(content) {
  const text = typeof content === 'string' ? content : '';
  const m = text.match(/<USER_REQUEST>([\s\S]*?)(?:<\/USER_REQUEST>|$)/);
  return (m ? m[1] : text).trim();
}

/** Push one Antigravity step onto `messages`. Rows without the step shape are ignored. */
export function appendAntigravityStep(obj, messages) {
  if (!isAntigravityRecord(obj)) return;
  const ts = obj.created_at;
  const content = typeof obj.content === 'string' ? obj.content : '';

  if (obj.type === 'USER_INPUT') {
    const text = antigravityUserText(content);
    if (text) messages.push({ role: 'user', text, ts });
    return;
  }

  if (obj.type === 'PLANNER_RESPONSE') {
    const parts = [];
    if (typeof obj.thinking === 'string' && obj.thinking) {
      parts.push({ kind: 'thinking', text: truncate(obj.thinking, 1500) });
    }
    if (content) parts.push({ kind: 'text', text: content });
    if (parts.length > 0) messages.push({ role: 'assistant', parts, ts });
    return;
  }

  // Any other step is the agent acting: record the call (named by its step
  // type) and its output, flagged as an error when it did not finish DONE.
  const error = typeof obj.status === 'string' && obj.status !== 'DONE';
  messages.push({
    role: 'assistant',
    parts: [{ kind: 'tool', name: obj.type, input: `step ${obj.step_index}` }],
    ts,
  });
  messages.push({
    role: 'user_complex',
    parts: [{ kind: 'tool_result', error, text: truncate(error ? `status ${obj.status}: ${content}` : content, 800) }],
    hasError: error,
    ts,
  });
}
