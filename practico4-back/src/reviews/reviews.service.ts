import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './entities/review.entity';
import { Movie } from '../movies/entities/movie.entity';
import { User } from '../users/entities/user.entity';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private reviewsRepository: Repository<Review>,
    @InjectRepository(Movie)
    private moviesRepository: Repository<Movie>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

   async create(userId: number, data: CreateReviewDto): Promise<Review> {
        const user = await this.usersRepository.findOne({ where: { id: userId } });
        if (!user) throw new NotFoundException('User not found');

        const movie = await this.moviesRepository.findOne({ where: { id: data.movieId } });
        if (!movie) {
            throw new NotFoundException("Movie not found");
        }

        const review = this.reviewsRepository.create({
            rating: data.rating,
            text: data.text,
            user,
            movie,
        });

        return this.reviewsRepository.save(review);
    }

  findByUser(userId: number): Promise<Review[]> {
    return this.reviewsRepository.find({
      where: { user: { id: userId } },
      order: { createdAt: 'DESC' },
    });
  }

  async update(id: number, data: UpdateReviewDto): Promise<Review> {
    const review = await this.reviewsRepository.findOne({ where: { id } });
    if (!review) throw new NotFoundException();

    Object.assign(review, data);
    return this.reviewsRepository.save(review);
  }

  async delete(id: number): Promise<void> {
    const review = await this.reviewsRepository.findOne({ where: { id } });
    if (!review) throw new NotFoundException();
    await this.reviewsRepository.remove(review);
  }
}
