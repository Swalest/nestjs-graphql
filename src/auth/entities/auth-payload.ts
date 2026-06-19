import { Field, ObjectType } from "@nestjs/graphql";
import { UserRole } from "src/user/enum/user-role.enum";

@ObjectType()
export class AuthPayload{
    @Field()
    userId?: string;

    @Field()
    username?: string;

    @Field()
    email?: string;

    @Field(()=>UserRole)
    role?: UserRole;

    @Field()
    accessToken?: string;
}