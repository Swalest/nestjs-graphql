import { Repository } from 'typeorm';
import * as DataLoader from 'dataloader';
import { Inject, Injectable, Scope } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/entities/user.entity';
import { Poste } from 'src/post/entities/post.entity';
import { Comment } from 'src/comments/entities/comment.entity';
import { PubSub } from 'graphql-subscriptions';

@Injectable()
export class DataLoaderService {
  constructor(
    @Inject('PUB_SUB') private pubSub: PubSub,
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Poste) private postRepo: Repository<Poste>,
    @InjectRepository(Comment) private commentRepo: Repository<Comment>,
  ) {}

  // DataLoader moderne pour Posts par User
  getUserPostsLoader() {
    return new DataLoader(async (userIds: readonly string[]) => {
      const posts = await this.postRepo
                    .createQueryBuilder('post')
                    .leftJoinAndSelect('post.user', 'user')
                    .where('user.id IN (:...userIds)', { userIds: Array.from(userIds) })
                    .getMany();

      const postMap = new Map();
      posts.forEach(post => {
        if(!postMap.has(post.userId)) postMap.set(post.userId, []);
        postMap.get(post.userId).push(post);
      });
      

      return userIds.map(userId => postMap.get(userId) || []);
    });
  }

  // DataLoader pour Comments par Post
  getPostCommentsLoader() {
    return new DataLoader(async (postIds: readonly string[]) => {
      const comments = await this.commentRepo
                        .createQueryBuilder('comment')
                        .leftJoinAndSelect('comment.poste', 'post')
                        .leftJoinAndSelect('comment.author', 'author')
                        .where('post.id IN (:...postIds)', { postIds: Array.from(postIds) })
                        .getMany();

      const commentMap = new Map();
      comments.forEach(comment => {
        if(!commentMap.has(comment.posteId)) commentMap.set(comment.posteId, []);
        commentMap.get(comment.posteId).push(comment);
      });

      return postIds.map(postId => commentMap.get(postId) || []);
    });
  }
  
  // DataLoader pour Author par Post
  getPostAuthorsLoader() {
    return new DataLoader(async (postIds: readonly string[]) => {
      const posts = await this.postRepo
        .createQueryBuilder('post')
        .leftJoinAndSelect('post.user', 'user')
        .where('post.id IN (:...postIds)', { postIds: Array.from(postIds) })
        .getMany();

      const authorMap = new Map();
      posts.forEach(post => authorMap.set(post.id, post.user));

      return postIds.map(postId => authorMap.get(postId));
    });
  }

  // async getUsersWithStats() {
  //   new DataLoader(async (e: readonly unknown[])=>{
  //     const users = await this.userRepo
  //                       .createQueryBuilder('u')
  //                       .leftJoin('u.posts', 'p')
  //                       .leftJoin('u.comments', 'c')
  //                       .select(['u.id', 'u.username', 'u.email'])
  //                       .addSelect('COUNT(DISTINCT p.id)', 'postCount')
  //                       .addSelect('COUNT(DISTINCT c.id)', 'commentCount')
  //                       .groupBy('u.id')
  //                       .addGroupBy('u.username')
  //                       .addGroupBy('u.email')
  //                       .getMany();

  //       console.log(`users list: ${JSON.stringify(users, null, 2)}`);
  //       this.pubSub.publish('userStat', { userStat: users });
  //   });
  // }
  
}
