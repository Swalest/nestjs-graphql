import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { AppResolver } from './app.resolver';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import Data from './config/data-source.config';
import { UserModule } from './user/user.module';
import { PostModule } from './post/post.module';
import { AuthModule } from './auth/auth.module';
import { CommentsModule } from './comments/comments.module';
import { DataLoaderModule } from './common/dataloader/data-loader.module';
import { DataLoaderService } from './common/dataloader/data-loader.service';
import { PubSub } from 'graphql-subscriptions';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal:true
    }),
    
    TypeOrmModule.forRoot(Data.dataSourceOptions),
    
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true,
      subscriptions: {
        'graphql-ws': true
      },
      debug: true,
      playground: true,
      //context: ({ req }) => ({ dataLoaders: req.dataLoaders }),
      context: ({ req, connection }) => {
      // ✅ Vérifier si c'est WebSocket (subscription)
      if(connection) {
        // WebSocket: extraire req de connection.context
        const subscriptionReq = connection.context.req || connection.context.request;
        return { 
          req: subscriptionReq,
          dataLoaders: subscriptionReq?.dataLoaders || {}  // ✅ Évite undefined
        };
      }
      
      // ✅ HTTP: utiliser req directement
      return { 
        req,
        dataLoaders: req?.dataLoaders || {}  // ✅ Évite undefined
      };
    },
    }),
    DataLoaderModule,
    UserModule,
    PostModule,
    AuthModule,
    CommentsModule,
  ],
  providers: [
    AppResolver, 
    { 
      provide: 'PUB_SUB', 
      useValue: new PubSub() 
    }
  ],
})
export class AppModule implements NestModule {
  constructor(private dataLoaderService: DataLoaderService) {}

  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(this.createDataLoaderMiddleware())
      .forRoutes({ path: '/graphql', method: RequestMethod.ALL });
  }

  private createDataLoaderMiddleware() {
    return async (req: any, res: any, next: () => void) => {
      req.dataLoaders = {
        userPostsLoader: this.dataLoaderService.getUserPostsLoader(),
        postCommentsLoader: this.dataLoaderService.getPostCommentsLoader(),
        postAuthorsLoader: this.dataLoaderService.getPostAuthorsLoader(),
      };
      next();
    };
  }
}
