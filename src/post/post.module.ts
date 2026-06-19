import { Module } from '@nestjs/common';
import { PostService } from './post.service';
import { PostResolver } from './post.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Poste } from './entities/post.entity';
import { DataLoaderModule } from 'src/common/dataloader/data-loader.module';
import { StatisticsModule } from 'src/shared/statistics/statistics.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Poste]),
    DataLoaderModule, StatisticsModule
  ],
  providers: [PostResolver, PostService],
  exports: [PostService],
})
export class PostModule {}
