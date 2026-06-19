import { Inject, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { PubSub } from "graphql-subscriptions";
import { User } from "src/user/entities/user.entity";
import { Repository } from "typeorm";

@Injectable()
export class StatisticsService{
    constructor(
        @InjectRepository(User)
        private readonly userRepo: Repository<User>,
        @Inject('PUB_SUB') readonly pubSub: PubSub,
    ){}

    async getUsersWithStats() {
        const users = await this.userRepo
                        .createQueryBuilder('u')
                        .leftJoin('u.posts', 'p')
                        .leftJoin('p.comments', 'c')
                        .select(['u.id AS id', 'u.username AS username', 'u.email AS email'])
                        .addSelect(['COUNT(DISTINCT p.id) AS postCount'])
                        .addSelect(['COUNT(DISTINCT c.id) AS commentCount'])
                        .groupBy('u.id')
                        .addGroupBy('u.username')
                        .addGroupBy('u.email')
                        .getRawMany();

        console.log(`users list: ${JSON.stringify(users, null, 2)}`);
        await this.pubSub.publish('userStat', users);
        return users[0];
    }
}