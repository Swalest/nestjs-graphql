import { Field, InputType } from "@nestjs/graphql";
import { IsNotEmpty, IsString, MinLength } from "class-validator";

@InputType()
export class SignInInput{
    @IsNotEmpty()
    @IsString()
    @Field()
    username!: string;

    @IsNotEmpty()
    @IsString()
    @MinLength(1)
    @Field()
    password!: string;
}