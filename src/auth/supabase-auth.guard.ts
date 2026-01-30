import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
//import { ConfigService } from '@nestjs/config';

@Injectable()
export class SupabaseAuthGuard implements CanActivate {
    private supabase: SupabaseClient;

    constructor() {
        // Initialize Supabase client
        this.supabase = createClient(
            process.env.SUPABASE_URL || '',
            process.env.SUPABASE_ANON_KEY || '',
        );
    }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const authHeader = request.headers.authorization;

        if (!authHeader) {
            throw new UnauthorizedException('No authorization header found');
        }

        // Extract token from "Bearer <token>"
        const token = authHeader.replace('Bearer ', '');

        if (!token) {
            throw new UnauthorizedException('No token provided');
        }

        try {
            // Verify the JWT token with Supabase
            const { data: { user }, error } = await this.supabase.auth.getUser(token);

            if (error || !user) {
                throw new UnauthorizedException('Invalid token');
            }

            // Attach user to request object for use in controllers
            request.user = user;

            return true;
        } catch (error) {
            throw new UnauthorizedException('Token validation failed');
        }
    }
}
