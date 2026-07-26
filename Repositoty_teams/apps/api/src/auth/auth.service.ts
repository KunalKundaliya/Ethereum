import { Injectable } from '@nestjs/common';
import jwt from 'jsonwebtoken';

@Injectable()
export class AuthService {
    login(email: string, password: string) {
        if (!email || !password) {
            throw new Error('Invalid credentials');
        }

        const token = jwt.sign({ sub: 'demo-user', email, role: 'user' }, process.env.JWT_SECRET || 'dev-secret', {
            expiresIn: '1h',
        });

        return { accessToken: token, user: { email, role: 'user' } };
    }
}
