import { Column, Entity, PrimaryGeneratedColumn } from "typeorm"; // Cleaned import

@Entity('songs')
export class Song {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column('varchar', { array: true })
  artists: string[];

  @Column('date')
  releaseDate: string;

  @Column('integer') // Changed from 'time' to 'integer' to accept raw seconds like 240
  duration: number;

  @Column('text')
  lyrics: string;
}