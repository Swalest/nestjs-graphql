import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { UpdatePostInput } from './dto/update-post.input';
import { InjectRepository } from '@nestjs/typeorm';
import { Poste } from './entities/post.entity';
import { Repository } from 'typeorm';
import { CreatePostFullDataInput } from './dto/create-post-full-data.input';
import { CreatePostInput } from './dto/create-post.input';

@Injectable()
export class PostService {
  constructor(
    @InjectRepository(Poste)
    private readonly posteRepo: Repository<Poste>,
  ){}

  async create(dto: CreatePostFullDataInput) {
    let input: CreatePostInput[] = new Array();
    for(let data of dto.posts){
      input.push({...data, userId: dto.userId });
    }

    const postes = await this.posteRepo.save(input);
    if(postes) return postes;
    throw new ConflictException(`Sorry, the posts recording failed !`);
  }

  async findAll() {
    return await this.posteRepo.find();
  }

  async findOne(id: string) {
    const poste = await this.posteRepo
            .findOne({
              where: { id },
              relations: { user: true }
            });
    if(poste) return poste;
    throw new NotFoundException(`The post corresponding to that id doesn't exist yet !`);
  }

  async update(id: string, updateInput: UpdatePostInput) {
    await this.getOne(updateInput.id);
    await this.posteRepo.update(id, updateInput);
    return await this.getOne(updateInput.id);
  }

  remove(id: number) {
    return `This action removes a #${id} post`;
  }

  async getOne(id: string){
    const poste = await this.posteRepo.findOne({ where: { id }});
    if(poste) return poste;
    throw new NotFoundException(`The post corresponding to that id doesn't exist yet !`);
  }
}
