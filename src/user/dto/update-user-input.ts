import { PartialType } from "@nestjs/mapped-types";
import { CreateUserInput } from "./create-user.input";
import { IsNotEmpty, IsUUID } from "class-validator";
import { Field } from "@nestjs/graphql";

export class UpdateUserInput extends PartialType(CreateUserInput){
    // @IsNotEmpty()
    // @IsUUID()
    // @Field()
    // id: string;
}