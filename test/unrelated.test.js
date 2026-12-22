import test from "node:test";
import assert from "node:assert/strict";

test("unrelated health check stays green", () => {
  assert.equal(1 + 1, 2);
});
