import { Module } from '@nestjs/common';
import { UserResolver } from './user.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { UserService } from './user.service';
import { AuthModule } from 'src/auth/auth.module';
import { DataLoaderModule } from 'src/common/dataloader/data-loader.module';
import { PubSub } from 'graphql-subscriptions';
import { StatisticsModule } from 'src/shared/statistics/statistics.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    AuthModule, DataLoaderModule
  ],
  providers: [
    UserResolver,
    UserService,
    StatisticsModule,
    { 
      provide: 'PUB_SUB', 
      useValue: new PubSub() 
    }
  ]
})
export class UserModule {}
