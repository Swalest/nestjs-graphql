import { Module } from '@nestjs/common';
import { AuthResolver } from './auth.resolver';
import { AuthService } from './auth.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/user/entities/user.entity';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { StringValue } from 'ms';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
    imports: [
        TypeOrmModule.forFeature([User]),
        JwtModule.registerAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: async (configServ: ConfigService) =>({
                secret: configServ.get<string>('JWT_SECRET', 'defaultSecret'),
                signOptions: {
                    expiresIn: configServ.get<string>('JWT_EXPIRES_IN') as StringValue
                }
            })
        })
    ],
    providers: [AuthResolver, AuthService, JwtStrategy],
    exports: [AuthService]
})
export class AuthModule {}
