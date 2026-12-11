const addressPattern = /^0x[a-fA-F0-9]{40}$/;
const hashPattern = /^0x[a-fA-F0-9]{64}$/;
const weiPerEth = 1_000_000_000_000_000_000n;

export type SearchInput =
  | { kind: "transaction"; hash: string }
  | { kind: "block"; blockTag: string }
  | { kind: "invalid" };

export function isEthereumAddress(value: string): boolean {
  return addressPattern.test(value);
}

export function resolveSearchInput(query: string): SearchInput {
  if (hashPattern.test(query)) return { kind: "transaction", hash: query };
  if (!/^(0x[0-9a-fA-F]+|[0-9]+)$/.test(query)) return { kind: "invalid" };
  try {
    const number = BigInt(query);
    return number < 0n ? { kind: "invalid" } : { kind: "block", blockTag: `0x${number.toString(16)}` };
  } catch {
    return { kind: "invalid" };
  }
}

export function formatEthBalance(wei: bigint): string {
  const wholeEth = wei / weiPerEth;
  const fractionEth = (wei % weiPerEth)
    .toString()
    .padStart(18, "0")
    .slice(0, 6);
  return `${wholeEth}.${fractionEth}`;
}
