import type {
  NextFunction,
  Request,
  Response,
} from "express";

import jwt from "jsonwebtoken";

import type {
  RolUsuario,
} from "@prisma/client";

type TokenPayload = {
  id: number;
  rol: RolUsuario;
};

export function verifyToken(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const authorization =
      req.headers.authorization;

    if (!authorization) {
      return res.status(401).json({
        message:
          "Token de autenticación requerido",
      });
    }

    const [tipo, token] =
      authorization.split(" ");

    if (
      tipo !== "Bearer" ||
      !token
    ) {
      return res.status(401).json({
        message:
          "Formato de token inválido",
      });
    }

    const jwtSecret =
      process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new Error(
        "JWT_SECRET no configurado"
      );
    }

    const payload =
      jwt.verify(
        token,
        jwtSecret
      ) as TokenPayload;

    req.usuario = {
      id: payload.id,
      rol: payload.rol,
    };

    next();
  } catch {
    return res.status(401).json({
      message:
        "Token inválido o expirado",
    });
  }
}