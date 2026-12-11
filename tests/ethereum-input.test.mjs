import assert from "node:assert/strict";
import test from "node:test";
import { formatEthBalance, isEthereumAddress, resolveSearchInput } from "../src/lib/ethereum-input.mts";

test("resolves decimal and hexadecimal block numbers to canonical hex tags", () => {
  assert.deepEqual(resolveSearchInput("123"), { kind: "block", blockTag: "0x7b" });
  assert.deepEqual(resolveSearchInput("0x00ff"), { kind: "block", blockTag: "0xff" });
});

test("recognizes transaction hashes and rejects malformed search values", () => {
  const hash = `0x${"a".repeat(64)}`;
  assert.deepEqual(resolveSearchInput(hash), { kind: "transaction", hash });
  assert.deepEqual(resolveSearchInput("0x"), { kind: "invalid" });
  assert.deepEqual(resolveSearchInput("-1"), { kind: "invalid" });
  assert.deepEqual(resolveSearchInput("latest"), { kind: "invalid" });
});

test("validates 20-byte hexadecimal addresses", () => {
  assert.equal(isEthereumAddress(`0x${"b".repeat(40)}`), true);
  assert.equal(isEthereumAddress(`0x${"b".repeat(39)}`), false);
  assert.equal(isEthereumAddress(`0x${"g".repeat(40)}`), false);
});

test("formats ETH balances without floating-point precision loss", () => {
  assert.equal(formatEthBalance(1_000_000_000_000_000_000n), "1.000000");
  assert.equal(formatEthBalance(123_456_789_012_345_678_901_234_567_890n), "123456789012.345678");
});
