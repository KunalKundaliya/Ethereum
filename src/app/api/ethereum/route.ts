import { NextRequest, NextResponse } from "next/server";
import { errorMessage, errorStatus, rpc, type RpcBlock } from "@/lib/ethereum";
import { formatEthBalance, isEthereumAddress, resolveSearchInput } from "@/lib/ethereum-input.mts";

function failure(error: unknown) {
  return NextResponse.json({ error: errorMessage(error) }, { status: errorStatus(error) });
}

function formatGwei(hex: string): string {
  const gwei = Number(BigInt(hex)) / 1e9;
  return Number.isFinite(gwei) ? gwei.toFixed(2) : "—";
}

export async function GET(request: NextRequest) {
  const mode = request.nextUrl.searchParams.get("mode");

  try {
    if (mode === "overview") {
      const [chainId, blockNumber, gasPrice, latestBlock] = await Promise.all([
        rpc<string>("eth_chainId"),
        rpc<string>("eth_blockNumber"),
        rpc<string>("eth_gasPrice"),
        rpc<RpcBlock | null>("eth_getBlockByNumber", ["latest", false]),
      ]);
      if (!latestBlock) return NextResponse.json({ error: "The RPC did not return the latest block." }, { status: 502 });
      return NextResponse.json({
        chainId,
        network: chainId === "0x1" ? "Ethereum mainnet" : `Chain ${chainId}`,
        blockNumber: Number(BigInt(blockNumber)),
        gasPriceGwei: formatGwei(gasPrice),
        latestBlock: {
          number: Number(BigInt(latestBlock.number)),
          hash: latestBlock.hash,
          timestamp: Number(BigInt(latestBlock.timestamp)),
          gasUsed: latestBlock.gasUsed,
          gasLimit: latestBlock.gasLimit,
          transactionCount: latestBlock.transactions.length,
        },
        source: "Ethereum JSON-RPC",
        fetchedAt: new Date().toISOString(),
      }, { headers: { "Cache-Control": "no-store" } });
    }

    if (mode === "search") {
      const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";
      const input = resolveSearchInput(query);
      if (input.kind === "transaction") {
        const transaction = await rpc<Record<string, unknown> | null>("eth_getTransactionByHash", [input.hash]);
        if (!transaction) return NextResponse.json({ error: "Transaction hash not found." }, { status: 404 });
        return NextResponse.json({ kind: "transaction", data: transaction });
      }
      if (input.kind === "block") {
        const block = await rpc<RpcBlock | null>("eth_getBlockByNumber", [input.blockTag, false]);
        if (!block) return NextResponse.json({ error: "Block not found." }, { status: 404 });
        return NextResponse.json({ kind: "block", data: block });
      }
      return NextResponse.json({ error: "Enter a transaction hash or block number." }, { status: 400 });
    }

    if (mode === "wallet") {
      const address = request.nextUrl.searchParams.get("address") ?? "";
      if (!isEthereumAddress(address)) {
        return NextResponse.json({ error: "Enter a valid 20-byte Ethereum address." }, { status: 400 });
      }
      const [balance, nonce, code] = await Promise.all([
        rpc<string>("eth_getBalance", [address, "latest"]),
        rpc<string>("eth_getTransactionCount", [address, "latest"]),
        rpc<string>("eth_getCode", [address, "latest"]),
      ]);
      const wei = BigInt(balance);
      return NextResponse.json({
        address,
        balanceWei: wei.toString(),
        balanceEth: formatEthBalance(wei),
        transactionCount: Number(BigInt(nonce)),
        isContract: code !== "0x",
        source: "Ethereum JSON-RPC",
      });
    }

    if (mode === "contract") {
      const address = request.nextUrl.searchParams.get("address") ?? "";
      if (!isEthereumAddress(address)) {
        return NextResponse.json({ error: "Enter a valid 20-byte Ethereum address." }, { status: 400 });
      }
      const code = await rpc<string>("eth_getCode", [address, "latest"]);
      return NextResponse.json({
        address,
        hasCode: code !== "0x",
        bytecodeBytes: code === "0x" ? 0 : (code.length - 2) / 2,
        bytecode: code,
        source: "Ethereum JSON-RPC",
        note: "Bytecode retrieval is not a security audit. Verified source and analysis are not available from this RPC call.",
      });
    }

    return NextResponse.json({ error: "Supported modes: overview, search, wallet, contract." }, { status: 400 });
  } catch (error) {
    return failure(error);
  }
}
