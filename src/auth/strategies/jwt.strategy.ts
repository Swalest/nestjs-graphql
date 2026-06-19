import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { AuthService } from "../auth.service";
import { AuthJwtPayload } from "../types/auth-jwt-payload";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy){
    constructor(
        private readonly configServ: ConfigService,
        private readonly authServ: AuthService
    ){
        super ({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: configServ.getOrThrow<string>('JWT_SECRET'),
            ignoreExpiration: false
        })
    }

    validate(payload: AuthJwtPayload) {
        const { userId } = payload.sub;
        return this.authServ.validate(userId);
    }
}