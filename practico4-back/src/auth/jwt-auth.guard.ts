import { ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

@Injectable()
export class JwtAuthGuard extends AuthGuard("jwt") {
    handleRequest(err: any, user: any, info: any, context: ExecutionContext) {
        // 👇 DEBUG: ver qué está pasando realmente
        console.log("🔐 JWT GUARD err:", err);
        console.log("🔐 JWT GUARD info:", info);
        console.log("🔐 JWT GUARD user:", user);

        if (err || !user) {
            throw err || new UnauthorizedException();
        }
        return user;
    }
}
