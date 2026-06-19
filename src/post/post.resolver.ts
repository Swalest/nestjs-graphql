import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { PostService } from './post.service';
import { Poste } from './entities/post.entity';
import { UpdatePostInput } from './dto/update-post.input';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { UserRole } from 'src/user/enum/user-role.enum';
import { UseGuards } from '@nestjs/common';
import { RolesGuard } from 'src/auth/guards/roles/roles.guard';
import { GqlJwtGuardGuard } from 'src/auth/guards/gql-jwt-guard/gql-jwt-guard.guard';
import { CreatePostFullDataInput } from './dto/create-post-full-data.input';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { JwtUser } from 'src/auth/types/jwt-user';
import { User } from 'src/user/entities/user.entity';
import { DataLoaderService } from 'src/common/dataloader/data-loader.service';
import { StatisticsService } from 'src/shared/statistics/statistics.service';

@Resolver(() => Poste)
export class PostResolver {
  constructor(
    private readonly postService: PostService,
    private dataLoaderService: DataLoaderService,
    private statService: StatisticsService
  ) {}

  @Roles(UserRole.ADMIN, UserRole.USER)
  @UseGuards(RolesGuard)
  @UseGuards(GqlJwtGuardGuard)
  @Mutation(() => [Poste])
  createPost(
    @CurrentUser() user: JwtUser,
    @Args('createInput') input: CreatePostFullDataInput) {
      input.userId = user.userId;
    return this.postService.create(input);
  }

  @Roles(UserRole.USER)
  @UseGuards(RolesGuard)
  @UseGuards(GqlJwtGuardGuard)
  @Query(() => [Poste], { name: 'posts' })
  findAll() {
    console.time('📊 Posts + Relations (DataLoader)');
    const result = this.postService.findAll();
    console.timeEnd('📊 Posts + Relations (DataLoader)');
    this.statService.getUsersWithStats();
    return result;
  }

  @Query(() => Poste, { name: 'post' })
  findOne(@Args('id', { type: () => String }) id: string) {
    return this.postService.findOne(id);
  }

  @UseGuards(GqlJwtGuardGuard)
  @Mutation(() => Poste)
  updatePost(@Args('updateInput') input: UpdatePostInput) {
    return this.postService.update(input.id, input);
  }

  @Mutation(() => Poste)
  removePost(@Args('id', { type: () => Int }) id: number) {
    return this.postService.remove(id);
  }

  //DataLoader MAGIC : 1 requête SQL pour TOUS les authors
  @ResolveField('user', () => User)
  async getAuthor(@Parent() post: Poste) {
    const loader = this.dataLoaderService.getPostAuthorsLoader();
    return loader.load(post.id);
  }

  
}
