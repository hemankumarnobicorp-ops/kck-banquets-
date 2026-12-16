/** Splits copy at full stops (and ? or !) so each sentence can start on its own line. */
export function sentences(text: string) {
  return text.split(/(?<=[.?!])\s+(?=[A-Z"'‘“])/).filter(Boolean);
}
