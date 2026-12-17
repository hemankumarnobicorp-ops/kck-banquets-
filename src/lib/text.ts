/** Names that should never be split across two lines. */
const KEEP_TOGETHER = ['Kappa Chakka Kandhari', 'New York', 'KCK Banquets', 'KCK Caterers', 'Chef Regi Mathew', 'Regi Mathew', 'Chef Regi', 'No. 1', 'Top 30', 'One Knife'];

/** Joins each protected name with non-breaking spaces. */
export function keepNames(text: string) {
  return KEEP_TOGETHER.reduce((t, name) => t.split(name).join(name.replace(/ /g, ' ')), text);
}

/** Splits copy at full stops (and ? or !) so each sentence can start on its own line. */
export function sentences(text: string) {
  return keepNames(text)
    .split(/(?<=[.?!])\s+(?=[A-Z"'‘“])/)
    .filter(Boolean);
}
