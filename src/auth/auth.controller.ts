import { Body, Controller, Post, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { AuthRequest } from './dto/auth.dto';

@Controller('api')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('register')
  register(@Body() body: AuthRequest, @Res() res: any) {
    try {
      const result = this.authService.register(body.name, body.password);
      return res.status(201).json(result);
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  }

  @Post('login')
  login(@Body() body: AuthRequest, @Res() res: any) {
    const result = this.authService.login(body.name, body.password);

    if (!result) {
      return res.status(400).json({ message: 'invalid credentials' });
    }

    const refreshToken = this.authService.getRefreshToken(result.user);

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      path: '/',
    });

    return res.json(result);
  }

  @Post('refresh')
  refresh(@Req() req: Request, @Res() res: Response) {
    const result = this.authService.validateRefreshToken(req.cookies['refreshToken']);

    if (!result) {
      return res.status(401).json({ message: "token not valid" })
    }


    res.cookie('refreshToken', result.refreshToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      path: '/',
    });

    return res.json({ accessToken: result.accessToken });
  }

  @Post('logout')
  logout(@Req() req: Request, @Res() res: Response) {
    this.authService.logout(req.cookies['refreshToken']);
    return res.status(200).json({});
  }
}
