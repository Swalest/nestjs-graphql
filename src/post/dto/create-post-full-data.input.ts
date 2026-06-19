import { Field, InputType } from "@nestjs/graphql";
import { Type } from "class-transformer";
import { IsNotEmpty, IsOptional, IsUUID, ValidateNested } from "class-validator";
import { CreatePostInput } from "./create-post.input";

@InputType()
export class CreatePostFullDataInput{
    @Field(() => [CreatePostInput])
    @IsNotEmpty()
    @ValidateNested({ each: true })
    @Type(()=>CreatePostInput)
    posts!: CreatePostInput[];

    @IsOptional()
    @IsUUID()
    userId?: string;
}