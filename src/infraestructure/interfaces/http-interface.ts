import { NextFunction, Request } from "express";

import { UserEntity } from "../../domain/entities";
import { Socket } from "socket.io";

export interface HttpResponse {
  statusCode: number;
  body: any;
  success: boolean;
  message: string;
}

export interface HttpRequest {
  body?: any;
  params?: any;
  query?: any;
  user?: UserEntity;
  token?: string;
}
export interface HttpNext {
  next: NextFunction;
}

export interface CustomRequest extends Request {
  user?: UserEntity;
  token?: string;
}

export interface CustomSocket extends Socket {
  user?: UserEntity;
}
