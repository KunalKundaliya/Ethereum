import { Module } from '@nestjs/common';
import { HealthController } from './health/health.controller';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { WalletController } from './wallet/wallet.controller';
import { WalletService } from './wallet/wallet.service';

@Module({
    imports: [],
    controllers: [HealthController, AuthController, WalletController],
    providers: [AuthService, WalletService],
})
export class AppModule { }
