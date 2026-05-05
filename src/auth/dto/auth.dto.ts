export class AuthRequest {
  name: string;
  password: string;
}

export class RegisterResponse {
  status: string;
  id: string;
}

export class LoginResponse {
  accessToken: string;
  user: {
    id: string;
    name: string;
  };
}
