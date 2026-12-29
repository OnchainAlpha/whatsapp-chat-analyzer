function sampleChat() {
  return "[09:00] Jo: Is the workshop full?\n[09:02] Ari: We have room for two people.\n[09:03] Ari: The morning session starts at ten.\n[09:09] Jo: Can we bring paper?\n[09:13] Ari: Yes, three sheets each.\n[09:33] Jo: Thanks, that helps!";
}
function analyzeChat(text, maxGap = Infinity) {
  if (
    typeof text !== "string" ||
    !(maxGap === Infinity || (Number.isInteger(maxGap) && maxGap >= 0))
  )
    throw new TypeError("Use text and a nonnegative minute cutoff.");
  const counts = new Map();
  const gaps = [];
  const skipped = [];
  let messages = 0,
    previous = null,
    latest = -1,
    excluded = 0;
  text.split(/\r\n?|\n/u).forEach((line, i) => {
    if (!line.trim()) return;
    const match = line.match(/^\[([01]\d|2[0-3]):([0-5]\d)\]\s+([^:]+):\s*(.+)$/u);
    const minutes = match ? Number(match[1]) * 60 + Number(match[2]) : -1;
    if (!match || !match[3].trim() || !match[4].trim() || minutes < latest) {
      skipped.push(i + 1);
      previous = null;
      return;
    }
    const speaker = match[3].trim();
    if (previous !== null && speaker !== previous) {
      const gap = minutes - latest;
      if (gap <= maxGap) gaps.push(gap);
      else excluded++;
    }
    counts.set(speaker, (counts.get(speaker) || 0) + 1);
    messages++;
    previous = speaker;
    latest = minutes;
  });
  const sorted = [...gaps].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  const median = sorted.length
    ? (sorted[middle] + sorted[Math.floor((sorted.length - 1) / 2)]) / 2
    : null;
  return {
    messages,
    participants: Array.from(counts, ([name, count]) => ({ name, count })),
    gaps,
    median,
    excluded,
    skipped,
  };
}

if (typeof module !== "undefined") module.exports = { analyzeChat, sampleChat };
