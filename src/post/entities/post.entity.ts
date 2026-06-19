import { Field, ObjectType } from "@nestjs/graphql";
import { Comment } from "src/comments/entities/comment.entity";
import { User } from "src/user/entities/user.entity";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@ObjectType()
@Entity()
export class Poste {
    @Field()
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Field()
    @Column()
    title!: string;

    @Field()
    @Column({ type: 'text' })
    content!: string;

    //@Field()
    @Column({ type: 'uuid' })
    userId!: string;

    @Field(() => User)
    @ManyToOne(()=>User, (user)=>user.posts, { onDelete: "CASCADE" })
    user!: Promise<User>;

    @Field(()=> [Comment])
    @OneToMany(()=>Comment, (comment)=>comment.poste, { cascade: true })
    comments?: Comment[];
}
