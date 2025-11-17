import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Patch,
    Post,
    UseGuards,
    Req,
} from "@nestjs/common";
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';



@Controller("reviews")
export class ReviewsController {
    constructor(private reviewsService: ReviewsService) {}

    @UseGuards(JwtAuthGuard)
    @Get("me")
    getMyReviews(@Req() req) {
        const userId = req.user.id;
        return this.reviewsService.findByUser(userId);
    }

    @UseGuards(JwtAuthGuard)
    @Post()
    create(@Req() req, @Body() body: CreateReviewDto) {
        const userId = req.user.id;
        return this.reviewsService.create(userId, body);
    }

    @UseGuards(JwtAuthGuard)
    @Patch(":id")
    update(@Param("id", ParseIntPipe) id: number, @Body() body: UpdateReviewDto) {
        return this.reviewsService.update(id, body);
    }

    @UseGuards(JwtAuthGuard)
    @Delete(":id")
    delete(@Param("id", ParseIntPipe) id: number) {
        return this.reviewsService.delete(id);
    }
}