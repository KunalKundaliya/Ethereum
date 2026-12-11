import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    status: "ok",
    service: "ethscope-web",
    ethereumRpcConfigured: Boolean(process.env.ETHEREUM_RPC_URL),
    checkedAt: new Date().toISOString(),
  }, { headers: { "Cache-Control": "no-store" } });
}
