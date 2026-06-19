import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Poste } from 'src/post/entities/post.entity';
import { User } from 'src/user/entities/user.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType()
@Entity()
export class Comment {
  @Field()
  @PrimaryGeneratedColumn('uuid')
  id?: string;
  
  @Field()
  @Column({ nullable: true })
  title?: string;
  
  @Field()
  @Column({ type: 'text' })
  content!: string;
  
  @Field()
  @Column({ type: 'uuid', nullable: true })
  posteId?: string;

  @Field()
  @Column({ type: 'uuid', nullable: true })
  authorId?: string;
  
  @Field(() => Poste)
  @ManyToOne(()=>Poste, (poste)=>poste.comments, { onDelete: "CASCADE" })
  poste!: Promise<Poste>;
  
  @Field(() => User)
  @ManyToOne(()=>User, (user)=>user.commentaires, { onDelete: "CASCADE" })
  author?: Promise<User>;
}
