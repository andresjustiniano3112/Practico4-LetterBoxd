import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";

interface JwtPayload {
    sub: number;
    email: string;
    fullName: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: "practico4_super_secret",
        });
    }

    async validate(payload: JwtPayload) {
         console.log("✅ JWT payload:", payload); // <-- agrega esto temporalmente
        return {
            id: payload.sub,
            email: payload.email,
            fullName: payload.fullName,
        };
    }
}
