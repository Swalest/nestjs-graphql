import { Field, ObjectType } from "@nestjs/graphql"

@ObjectType()
export class UserStatisticDto{
    @Field()
    id!: string;

    @Field()
    username!: string;

    @Field()
    email!: string;

    @Field()
    postCount!: string;

    @Field()
    commentCount!: string;
};