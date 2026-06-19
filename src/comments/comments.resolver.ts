import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { CommentsService } from './comments.service';
import { Comment } from './entities/comment.entity';
import { UpdateCommentInput } from './dto/update-comment.input';
import { UseGuards } from '@nestjs/common';
import { GqlJwtGuardGuard } from 'src/auth/guards/gql-jwt-guard/gql-jwt-guard.guard';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { JwtUser } from 'src/auth/types/jwt-user';
import { CreateCommentFullDataInput } from './dto/create-comment-fullData.input';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { UserRole } from 'src/user/enum/user-role.enum';
import { RolesGuard } from 'src/auth/guards/roles/roles.guard';
import { DataLoaderService } from 'src/common/dataloader/data-loader.service';
import { Poste } from 'src/post/entities/post.entity';
import { StatisticsService } from 'src/shared/statistics/statistics.service';

@Resolver(() => Comment)
export class CommentsResolver {
  constructor(
    private readonly commentsService: CommentsService,
    private readonly dataLoaderService: DataLoaderService,
    private readonly statService: StatisticsService
  ) {}

  @UseGuards(GqlJwtGuardGuard)
  @Mutation(() => Comment)
  async createComment(
    @CurrentUser() user: JwtUser,
    @Args('createCommentInput') input: CreateCommentFullDataInput) {
    input.authorId = user.userId;
    await this.statService.getUsersWithStats();
    return this.commentsService.create(input);
  }

  /**
   * For administrating
   * @param { string } posteId 
   * @returns 
   */
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.USER)
  @UseGuards(RolesGuard)
  @UseGuards(GqlJwtGuardGuard)
  @Query(() => [Comment], { name: 'admin_comments' })
  findAll(@Args('posteId', { type: () => String }) posteId: string) {
    return this.commentsService.findAll(posteId);
  }

  @UseGuards(GqlJwtGuardGuard)
  @Query(() => Comment, { name: 'comment' })
  findOne(@Args('id', { type: () => String }) id: string) {
    return this.commentsService.findOne(id);
  }

  @UseGuards(GqlJwtGuardGuard)
  @Mutation(() => Comment)
  updateComment(@Args('updateCommentInput') updateCommentInput: UpdateCommentInput) {
    return this.commentsService.update(updateCommentInput.id, updateCommentInput);
  }

  @Mutation(() => Comment)
  removeComment(@Args('id', { type: () => Int }) id: number) {
    return this.commentsService.remove(id);
  }

  //DataLoader : 1 requête pour TOUS les posts des users
  @ResolveField('comments', () => [Comment])
  async getPosts(@Parent() poste: Poste) {
    const loader = this.dataLoaderService.getPostCommentsLoader();
    return loader.load(poste.id);
  }
}
