import { Injectable } from '@nestjs/common';

@Injectable()
export class SongsService {
    // local array
    private readonly songs: any[] = [];
 
    create(song: any) {
        this.songs.push(song);
          return song; // Return the created song
    }

    findAll() {
        return this.songs;
    }
}
