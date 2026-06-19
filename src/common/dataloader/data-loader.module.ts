import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataLoaderService } from './data-loader.service';
import { User } from 'src/user/entities/user.entity';
import { Poste } from 'src/post/entities/post.entity';
import { Comment } from 'src/comments/entities/comment.entity';
import { PubSub } from 'graphql-subscriptions';

@Module({
  imports: [TypeOrmModule.forFeature([User, Poste, Comment])],
  providers: [
    DataLoaderService,
    { 
        provide: 'PUB_SUB', 
        useValue: new PubSub() 
    }
  ],
  exports: [DataLoaderService],
})
export class DataLoaderModule {}
