import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { UserLoginDto } from './dto/user-login.dto';
import { UserRegisterDto } from './dto/user-register.dto';
import { UserRegisterResponseDto } from './dto/user-register-response.dto';
import { stringToSha1 } from './utils';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) {}

    async register(body: UserRegisterDto): Promise<UserRegisterResponseDto> {
        const user = await this.usersService.findByEmail(body.email);
        if (user) {
            throw new ConflictException("User already exists");
        }

        const hashedPassword = stringToSha1(body.password);

        const newUser = await this.usersService.createUser({
            email: body.email,
            password: hashedPassword,
            fullName: body.fullName,
        });

        return { id: newUser.id, email: newUser.email, fullName: newUser.fullName };
    }

    async login(body: UserLoginDto): Promise<any> {
        const user = await this.usersService.findByEmail(body.email);
        if (!user) {
            throw new UnauthorizedException();
        }

        const hashedPassword = stringToSha1(body.password);
        if (user.password !== hashedPassword) {
            throw new UnauthorizedException();
        }

        const payload = {
            sub: user.id,
            email: user.email,
            fullName: user.fullName,
        };

        const access_token = await this.jwtService.signAsync(payload);

        return {
            access_token,
            user: {
                id: user.id,
                email: user.email,
                fullName: user.fullName,
            },
        };
    }
}

