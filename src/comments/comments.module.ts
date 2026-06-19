import { Module } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CommentsResolver } from './comments.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Comment } from './entities/comment.entity';
import { PostModule } from 'src/post/post.module';
import { DataLoaderModule } from 'src/common/dataloader/data-loader.module';
import { StatisticsModule } from 'src/shared/statistics/statistics.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Comment]),
    PostModule, DataLoaderModule,
    StatisticsModule
  ],
  providers: [CommentsResolver, CommentsService],
  exports: []
})
export class CommentsModule {}
