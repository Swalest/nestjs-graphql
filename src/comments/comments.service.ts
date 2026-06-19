import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCommentInput } from './dto/create-comment.input';
import { UpdateCommentInput } from './dto/update-comment.input';
import { InjectRepository } from '@nestjs/typeorm';
import { Comment } from './entities/comment.entity';
import { Repository } from 'typeorm';
import { CreateCommentFullDataInput } from './dto/create-comment-fullData.input';
import { PostService } from 'src/post/post.service';

@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(Comment)
    private readonly commentRepo: Repository<Comment>,
    private readonly postService: PostService
  ){}

  async create(input: CreateCommentFullDataInput) {
    const poste = await this.postService.findOne(input.posteId);
    let comments: CreateCommentInput[] = new Array();
    if(poste && input.comments?.length){
      for(let commentaire of input.comments)
        comments.push({...commentaire, posteId: poste.id, authorId: input.authorId });
    }
    const commentaires = await this.commentRepo.save(comments);
    if(commentaires) return commentaires;
    throw new ConflictException(`comments recording failed !`);
  }

  async findAll(posteId: string) {
    return await this.commentRepo.find({ where: { posteId }});
  }

  async findOne(id: string) {
    const commentaire = await this.commentRepo
                    .findOne({
                      where: { id },
                      relations: { poste: {user: true }}
                    });
    if(commentaire) return commentaire;
    throw new NotFoundException(`The comment corresponding to that id doesn't exist yet !`);
  }

  async update(id: string, updateInput: UpdateCommentInput) {
    await this.getOne(updateInput.id);
    await this.commentRepo.update(id, updateInput);
    return await this.getOne(updateInput.id);
  }

  remove(id: number) {
    return `This action removes a #${id} comment`;
  }

  /**
   * 
   * @param [ string } id 
   * @returns 
   */
  async getOne(id: string){
    const commentaire = await this.commentRepo.findOne({ where: { id }});
    if(commentaire) return commentaire;
    throw new NotFoundException(`The comment corresponding to that id doesn't exist yet !`);
  }
}
