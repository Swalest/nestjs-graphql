import { Field, ObjectType } from "@nestjs/graphql";
import { Poste } from "src/post/entities/post.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { UserRole } from "../enum/user-role.enum";
import { Comment } from "src/comments/entities/comment.entity";

@ObjectType()
@Entity()
export class User{
    @Field(()=> String)
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Field(()=> String)
    @Column()
    username!: string;

    @Field()
    @Column()
    email!: string;

    @Field(()=>UserRole)
    @Column({ type: 'enum', enum: UserRole, default: UserRole.USER })
    role!: UserRole;

    @Column({ nullable: true })
    password!: string;

    @Column({ nullable: true })
    salt?: string;

    @Field(()=> [Poste])
    @OneToMany(()=>Poste, (post)=>post.user, { cascade: true })
    posts?: Promise<Poste[]>;

    @Field(()=> [Comment])
    @OneToMany(()=>Comment, (comment)=>comment.author, { cascade: true })
    commentaires?: Promise<Comment[]>;
}