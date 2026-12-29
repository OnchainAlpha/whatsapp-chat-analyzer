const test = require("node:test");
const assert = require("node:assert/strict");
const { analyzeChat, sampleChat } = require("./model.js");

test("counts all messages but measures only speaker changes", () => {
  const report = analyzeChat(sampleChat());
  assert.equal(report.messages, 6);
  assert.deepEqual(report.gaps, [2, 6, 4, 20]);
  assert.equal(report.median, 5);
  assert.equal(report.participants[0].count, 3);
});
test("cutoff affects timing, not message totals", () => {
  const report = analyzeChat(sampleChat(), 10);
  assert.equal(report.median, 4);
  assert.equal(report.messages, 6);
  assert.equal(report.excluded, 1);
});
test("bad lines and backwards times interrupt timing", () => {
  const result = analyzeChat(
    "[09:00] Jo: Yes\nBad line\n[09:02] Ari: Ok\n[08:00] Jo: Test\n[10:00] Jo: Later",
  );
  assert.deepEqual(result.skipped, [2, 4]);
  assert.equal(result.median, null);
  assert.equal(analyzeChat("[10:00] A: Hi\n[10:00] B: Hi").median, 0);
  assert.throws(() => analyzeChat("", -1));
});
