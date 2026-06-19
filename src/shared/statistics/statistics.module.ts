import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/user/entities/user.entity';
import { StatisticsService } from './statistics.service';
import { PubSub } from 'graphql-subscriptions';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
  ],
  providers: [
      StatisticsService,
      { 
          provide: 'PUB_SUB', 
          useValue: new PubSub() 
      }
    ],
  exports: [StatisticsService]
})
export class StatisticsModule {}
