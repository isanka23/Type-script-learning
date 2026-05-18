import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'node_modules/typeorm';
import { Song } from './song.entity';
import { CreateSongDto } from './dto/create-song-dto';
import { InjectRepository } from 'node_modules/@nestjs/typeorm';
import { DeleteResult } from 'node_modules/typeorm/browser';
import { UpdateSongDto } from './dto/update-song-dto';
import { IPaginationOptions, paginate, Pagination } from 'node_modules/nestjs-typeorm-paginate/dist';

@Injectable()
export class SongsService {
  constructor(
    @InjectRepository(Song)
    private songsRepository: Repository<Song>,
  ) {}

  create(songDTO: CreateSongDto): Promise<Song> {
    const song = new Song();
    song.title = songDTO.title;
    song.artists = songDTO.artists;
    song.releaseDate = songDTO.releaseDate;
    song.duration = songDTO.duration;
    song.lyrics = songDTO.lyrics;

    return this.songsRepository.save(song);
  }

  findAll(): Promise<Song[]> {
    return this.songsRepository.find();
  }

  async findOne(id: number): Promise<Song> {
    const song = await this.songsRepository.findOneBy({ id });

    if (!song) {
      throw new NotFoundException(`Song with ID ${id} not found`);
    }

    return song; // TypeScript knows this is strictly a 'Song' now
  }

  remove(id: number): Promise<DeleteResult> {
    return this.songsRepository.delete(id);
  }

  async update(id: number, recordToUpdate: UpdateSongDto): Promise<Song> {
    // 1. Execute the update query in the database
    await this.songsRepository.update(id, recordToUpdate);

    // 2. Fetch the fresh database record
    const updatedSong = await this.songsRepository.findOneBy({ id });

    // 3. Fix the "null" type error: explicitly check if it exists
    if (!updatedSong) {
      throw new NotFoundException(`Song with ID ${id} not found`);
    }

    // 4. Safe to return! TypeScript knows it is definitely a 'Song' here, never 'null'
    return updatedSong;
  }

  async paginate(option:  IPaginationOptions): Promise<Pagination<Song>>{
    return paginate<Song>(this.songsRepository, option);
  }
}
