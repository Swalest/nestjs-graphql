import { Field, InputType } from "@nestjs/graphql";
import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator";

@InputType()
export class CreateUserInput{
    @IsNotEmpty()
    @IsString()
    @Field()
    username!: string;

    @IsNotEmpty()
    @IsEmail()
    @Field()
    email!: string;

    @IsNotEmpty()
    @IsString()
    @MinLength(3)
    @Field()
    password!: string;
}