import { Field, InputType } from "@nestjs/graphql";
import { CreateCommentInput } from "./create-comment.input";
import { IsNotEmpty, IsOptional, IsUUID, ValidateNested } from "class-validator";
import { Type } from "class-transformer";

@InputType()
export class CreateCommentFullDataInput{
    @Field(() =>[CreateCommentInput])
    @IsNotEmpty()
    @ValidateNested()
    @Type(()=>CreateCommentInput)
    comments!: CreateCommentInput[];

    @Field()
    @IsNotEmpty()
    @IsUUID()
    posteId!: string;

    @IsOptional()
    @IsUUID()
    authorId?: string;
}