import { DataLoginGoogle, SignTokenDto } from "../dtos";

import { UserEntity } from "../entities";

export abstract class AuthRepository {
  abstract signToken(payload: SignTokenDto): string;
  abstract signTokenRecovery(user_id: number, code: string): Promise<string>;
  abstract hashPassword(password: string): Promise<string>;
  abstract refreshToken(token: string): Promise<string>;
  abstract compare(password: string, hash: string): boolean;
  abstract validateCode(user: UserEntity, code: string): Promise<boolean>;
  abstract verifyToken(token: string): SignTokenDto;
  abstract verifyOTP(code: string, email: string): Promise<void>;
  abstract loginWithGoogle(
    payload: DataLoginGoogle
  ): Promise<{ token: string; userData: UserEntity }>;
  abstract logout(user_id: number, token: string): Promise<void>;
}
