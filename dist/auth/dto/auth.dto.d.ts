export declare class AuthRequest {
    name: string;
    password: string;
}
export declare class RegisterResponse {
    status: string;
    id: string;
}
export declare class LoginResponse {
    accessToken: string;
    user: {
        id: string;
        name: string;
    };
}
