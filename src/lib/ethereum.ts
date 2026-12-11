export type RpcBlock = {
  number: string;
  hash: string;
  timestamp: string;
  gasUsed: string;
  gasLimit: string;
  transactions: string[];
};

type RpcError = Error & { status?: number };

function rpcUrl(): string {
  const url = process.env.ETHEREUM_RPC_URL;
  if (!url) {
    const error = new Error("Ethereum RPC is not configured. Set ETHEREUM_RPC_URL in .env.local.") as RpcError;
    error.status = 503;
    throw error;
  }
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    const error = new Error("ETHEREUM_RPC_URL must be a valid HTTP(S) URL.") as RpcError;
    error.status = 500;
    throw error;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    const error = new Error("ETHEREUM_RPC_URL must use HTTP or HTTPS.") as RpcError;
    error.status = 500;
    throw error;
  }
  if (parsed.protocol === "http:" && !["localhost", "127.0.0.1", "::1"].includes(parsed.hostname)) {
    const error = new Error("Use HTTPS for non-local Ethereum RPC endpoints.") as RpcError;
    error.status = 500;
    throw error;
  }
  return parsed.toString();
}

export async function rpc<T>(method: string, params: unknown[] = []): Promise<T> {
  const endpoint = rpcUrl();
  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      const timeout = new Error("Ethereum RPC request timed out.") as RpcError;
      timeout.status = 504;
      throw timeout;
    }
    const unavailable = new Error("Could not reach the configured Ethereum RPC.") as RpcError;
    unavailable.status = 502;
    throw unavailable;
  }

  if (!response.ok) {
    const upstream = new Error(`Ethereum RPC returned HTTP ${response.status}.`) as RpcError;
    upstream.status = 502;
    throw upstream;
  }

  let payload: { result?: T; error?: { code: number; message: string } };
  try {
    payload = await response.json();
  } catch {
    const invalid = new Error("Ethereum RPC returned an invalid response.") as RpcError;
    invalid.status = 502;
    throw invalid;
  }
  if (payload.error) {
    const rpcError = new Error(`Ethereum RPC error ${payload.error.code}: ${payload.error.message}`) as RpcError;
    rpcError.status = 422;
    throw rpcError;
  }
  if (!("result" in payload)) {
    const missing = new Error("Ethereum RPC response did not contain a result.") as RpcError;
    missing.status = 502;
    throw missing;
  }
  return payload.result as T;
}

export function errorStatus(error: unknown): number {
  return typeof error === "object" && error !== null && "status" in error
    ? Number((error as RpcError).status) || 500
    : 500;
}

export function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Unexpected Ethereum RPC error.";
}
