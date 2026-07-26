import { Injectable } from '@nestjs/common';

@Injectable()
export class WalletService {
    getWallet(address: string) {
        return {
            address,
            chainId: Number(process.env.NEXT_PUBLIC_CHAIN_ID || 11155111),
            balance: '1.24 ETH',
            status: 'connected',
            lastActivity: '2026-07-25T12:00:00Z',
        };
    }
}
