import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { hash, verify } from 'argon2';
import { CreateUserInput } from 'src/user/dto/create-user.input';
import { User } from 'src/user/entities/user.entity';
import { UserRole } from 'src/user/enum/user-role.enum';
import { Repository } from 'typeorm';
import { SignInInput } from './dto/signIn.input';
import { AuthJwtPayload } from './types/auth-jwt-payload';
import { JwtService } from '@nestjs/jwt';
import { AuthPayload } from './entities/auth-payload';
import { JwtUser } from './types/jwt-user';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private readonly userRepo: Repository<User>,
        private readonly jwtServ: JwtService
    ){}

    async registerUser(input: CreateUserInput) {
        const hassPassword = await hash(input.password);
        let user = await this.userRepo.create({
                            ...input,
                            password: hassPassword,
                            role: UserRole.USER
                        });

        user = await this.userRepo.save(user);
        if(user) return user;
        throw new ConflictException(`Sorry, the user recording failed !`)
    }

    async validateLocalUser({ username, password }: SignInInput){
        const user = await this.userRepo.findOne({where: { username }});
        if(!user)
            throw new NotFoundException(`The user corresponding to that username doesn't exist yet !`)
        const passwordMatched = await verify(user.password, password);
        if(!passwordMatched)
            throw new UnauthorizedException('Invalid password !');

        return user;
    }

    async generateToken(userId: string, role: UserRole){
        const payload: AuthJwtPayload = { sub: { userId, role } };
        const accessToken = await this.jwtServ.signAsync(payload);
        return { accessToken };
    }

    async login(user: User): Promise<AuthPayload>{
        const { accessToken } = await this.generateToken(user.id, user.role);

        return {
                    userId: user.id,
                    username: user.username,
                    email: user.email,
                    role: user.role,
                    accessToken
                };
    }

    async validate(userId: string){
        const user = await this.userRepo.findOne({ where: { id: userId} });
        if(!user)
            throw new NotFoundException(`The user corresponfing to that id doesn't exist yet !`);
        const jwtUser: JwtUser = { userId: user.id, role: user.role };
        return jwtUser;
    }
}
