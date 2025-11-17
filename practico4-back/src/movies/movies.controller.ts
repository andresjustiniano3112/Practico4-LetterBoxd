import { Controller, Get, Param, ParseIntPipe, Post, Body, UseGuards } from "@nestjs/common";
import { MoviesService } from "./movies.service";
import { CreateMovieDto } from "./dto/create-movie.dto";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";

@Controller("movies")
export class MoviesController {
    constructor(private moviesService: MoviesService) {}

    @Get("top")
    getTop() {
        return this.moviesService.findTop();
    }

    @Get(":id")
    getOne(@Param("id", ParseIntPipe) id: number) {
        return this.moviesService.findById(id);
    }

    @Get()
    getAll() {
        return this.moviesService.getAllMovies();   
    }

    @UseGuards(JwtAuthGuard)
    @Post()
    create(@Body() body: CreateMovieDto) {
        return this.moviesService.create(body);
    }
}
  