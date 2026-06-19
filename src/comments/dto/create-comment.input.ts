import { InputType, Int, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';

@InputType()
export class CreateCommentInput {
  @Field()
  @IsOptional()
  @IsString()
  title?: string;

  @Field()
  @IsNotEmpty()
  @IsString()
  content!: string;

  @IsOptional()
  @IsUUID()
  posteId?: string;

  @IsOptional()
  @IsUUID()
  authorId?: string;
}
