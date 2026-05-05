import { AuthService } from './auth.service';
import { AuthRequest } from './dto/auth.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(body: AuthRequest, res: any): any;
    login(body: AuthRequest, res: any): any;
}
