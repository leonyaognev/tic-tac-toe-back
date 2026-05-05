import { Controller, Get, Post, Body, Param, Res, Req } from '@nestjs/common';
import { GamesService } from './games.service';
import { AuthService } from '../auth/auth.service';
import { CreateGameDto, MakeMoveDto } from './dto/game.dto';

@Controller('api/games')
export class GamesController {
  constructor(
    private readonly gamesService: GamesService,
    private readonly authService: AuthService,
  ) { }

  @Get()
  findAll(@Req() req: any, @Res() res: any) {
    const user = this.getAuthUser(req);
    if (!user) {
      return res.status(401).json({ message: 'token not valid' });
    }

    const games = this.gamesService.findAll();
    return res.json(games);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Req() req: any, @Res() res: any) {
    const user = this.getAuthUser(req);
    if (!user) {
      return res.status(401).json({ message: 'token not valid' });
    }

    const game = this.gamesService.findOne(id);
    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }

    return res.json(game);
  }

  @Post()
  create(@Body() body: CreateGameDto, @Req() req: any, @Res() res: any) {
    const user = this.getAuthUser(req);
    if (!user) {
      return res.status(401).json({ message: 'token not valid' });
    }

    const game = this.gamesService.createGame(user.id, user.name, body.vsAI);
    return res.json(game);
  }

  @Post(':id/join')
  join(@Param('id') id: string, @Req() req: any, @Res() res: any) {
    const user = this.getAuthUser(req);
    if (!user) {
      return res.status(401).json({ message: 'token not valid' });
    }

    try {
      const game = this.gamesService.joinGame(id, user.id, user.name);
      if (!game) {
        return res.status(404).json({ message: 'Game not found' });
      }
      return res.json(game);
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  }

  @Post(':id/move')
  move(@Param('id') id: string, @Body() body: MakeMoveDto, @Req() req: any, @Res() res: any) {
    const user = this.getAuthUser(req);
    if (!user) {
      return res.status(401).json({ message: 'token not valid' });
    }

    try {
      const game = this.gamesService.makeMove(id, user.id, body.i, body.j);
      if (!game) {
        return res.status(404).json({ message: 'Game not found' });
      }
      return res.status(200).json({ status: 'success' });
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  }

  private getAuthUser(req: any) {
    const authHeader = req.headers.authorization;
    if (!authHeader) return null;

    const token = authHeader.replace('Bearer ', '');
    return this.authService.validateAccessToken(token);
  }
}
