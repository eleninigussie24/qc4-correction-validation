import test from "node:test";
import assert from "node:assert/strict";
import { login } from "../src/login.js";

test("BUG-12 login regression returns 200", () => {
  assert.equal(login("secret"), 200);
});
