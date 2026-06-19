import { IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';
import { CreatePostInput } from './create-post.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdatePostInput extends PartialType(CreatePostInput) {
  @IsNotEmpty()
  @IsUUID()
  @Field()
  id!: string;

  @Field()
  @IsOptional()
  @IsString()
  title?: string;

  @Field()
  @IsOptional()
  @IsString()
  content?: string;
}
