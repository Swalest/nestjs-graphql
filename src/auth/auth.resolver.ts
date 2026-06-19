import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { User } from 'src/user/entities/user.entity';
import { CreateUserInput } from 'src/user/dto/create-user.input';
import { AuthPayload } from './entities/auth-payload';
import { SignInInput } from './dto/signIn.input';

@Resolver()
export class AuthResolver {
    constructor(
        private readonly authServ: AuthService,
    ){}

    @Mutation(()=>User)
    signUp(@Args('input') input: CreateUserInput){
        return this.authServ.registerUser(input);
    }

    @Mutation(()=>AuthPayload)
    async signIn(@Args('input') input: SignInInput){
        const user = await this.authServ.validateLocalUser(input);
        return await this.authServ.login(user);
    }
}
