import { Context, Parent, Query, ResolveField, Resolver, Subscription } from '@nestjs/graphql';
import { User } from './entities/user.entity';
import { UserService } from './user.service';
import { Inject, UseGuards } from '@nestjs/common';
import { GqlJwtGuardGuard } from 'src/auth/guards/gql-jwt-guard/gql-jwt-guard.guard';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { JwtUser } from 'src/auth/types/jwt-user';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { UserRole } from './enum/user-role.enum';
import { RolesGuard } from 'src/auth/guards/roles/roles.guard';
import { Poste } from 'src/post/entities/post.entity';
import { DataLoaderService } from 'src/common/dataloader/data-loader.service';
import { PubSub } from 'graphql-subscriptions';
import { UserStatisticDto } from './dto/user-statistic.dto';

@Resolver(() => User)
export class UserResolver {
  constructor(
    private readonly userService: UserService,
    private dataLoaderService: DataLoaderService,
    @Inject('PUB_SUB') private pubSub: PubSub,
  ) {}

  @Roles(UserRole.SUPERADMIN)
  @UseGuards(RolesGuard)
  @UseGuards(GqlJwtGuardGuard)
  @Query(() => [User], { name: 'users'})
  async users(
    @Context() context: any // or @CurrentUser() user: JwtUser
  ) {
    const user = context.req.user;
    console.log({ user });
    return this.userService.findAll();
  }

  //DataLoader : 1 requête pour TOUS les posts des users
  @ResolveField('posts', () => [Poste])
  async getPosts(@Parent() user: User) {
    const loader = this.dataLoaderService.getUserPostsLoader();
    return loader.load(user.id);
  }

  @Subscription(() => [UserStatisticDto], { name: 'userStat' })
  subscribeToUserStat() {
    console.log('✅ Subscription activée!');    
    const users = this.pubSub.asyncIterableIterator('userStat');
    console.log('✅ Iterator créé:', users);
    return users;
  }
}


