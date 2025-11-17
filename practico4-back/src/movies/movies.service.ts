import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movie } from './entities/movie.entity';
import { CreateMovieDto } from './dto/create-movie.dto';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private moviesRepository: Repository<Movie>,
  ) {}

  create(data: CreateMovieDto): Promise<Movie> {
    const movie = this.moviesRepository.create(data);
    return this.moviesRepository.save(movie);
  }

  findById(id: number): Promise<Movie | null> {
    return this.moviesRepository.findOne({
      where: { id },
      relations: ['reviews', 'reviews.user'],
    });
  }

  async getAllMovies() {
    return this.moviesRepository
      .createQueryBuilder("movie")
      .leftJoin("movie.reviews", "review")
      .select("movie.id", "id")
      .addSelect("movie.title", "title")
      .addSelect("movie.year", "year")
      .addSelect("movie.imageUrl", "imageUrl")
      .addSelect("COALESCE(AVG(review.rating), 0)", "avgRating")
      .groupBy("movie.id")
      .orderBy("movie.title", "ASC") 
      .getRawMany();
  }




  async findTop(): Promise<any[]> {
    const qb = this.moviesRepository
      .createQueryBuilder('movie')
      .leftJoin('movie.reviews', 'review')
      .select('movie.id', 'id')
      .addSelect('movie.title', 'title')
      .addSelect("movie.year", "year") 
      .addSelect('movie.imageUrl', 'imageUrl')
      .addSelect('AVG(review.rating)', 'avgRating')
      .groupBy('movie.id')
      .orderBy('avgRating', 'DESC')
      .limit(20);

    return qb.getRawMany();
  }


}
