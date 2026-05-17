import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SongsModule } from './songs/songs.module';
import { LoggerMiddleware } from './common/middleware/logger/logger.middleware';
import { SongsController } from './songs/songs.controller';
import { DataSource } from 'node_modules/typeorm';
import { Song } from './songs/song.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: '127.0.0.1', 
      port: 5432,
      username: 'postgres',
      password: 'PostgreSQL #23',
      database: 'spotify-clone',
      entities: [Song],
      synchronize: true,
    }),
    SongsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  constructor(private dataSource: DataSource) {
    console.log('DB name:', this.dataSource.options.database);
  }
  configure(consumer: MiddlewareConsumer) {
    //consumer.apply(LoggerMiddleware).forRoutes('songs'); // Apply middleware to all requests to /songs
    //consumer.apply(LoggerMiddleware).forRoutes({path: 'songs', method: RequestMethod.POST}); // Apply middleware only to POST requests to /songs
    consumer.apply(LoggerMiddleware).forRoutes(SongsController); // Apply middleware to all routes handled by SongsController
  }
}
