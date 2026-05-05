import { GamesService } from './games.service';
import { AuthService } from '../auth/auth.service';
import { CreateGameDto, MakeMoveDto } from './dto/game.dto';
export declare class GamesController {
    private readonly gamesService;
    private readonly authService;
    constructor(gamesService: GamesService, authService: AuthService);
    findAll(req: any, res: any): any;
    findOne(id: string, req: any, res: any): any;
    create(body: CreateGameDto, req: any, res: any): any;
    join(id: string, req: any, res: any): any;
    move(id: string, body: MakeMoveDto, req: any, res: any): any;
    private getAuthUser;
}
