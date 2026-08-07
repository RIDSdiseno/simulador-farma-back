import type {
  Request,
  Response,
} from "express";

import jwt from "jsonwebtoken";

import { prisma } from "../lib/prisma.js";

import {
  autenticarUsuario,
} from "../service/auth.service.js";

export async function login(
  req: Request,
  res: Response
) {
  try {
     console.log(
      ">>> LOGIN AUTH.CONTROLLER EJECUTADO"
    );
    const {
      email,
      password,
    } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        message:
          "Correo y contraseña son requeridos",
      });
    }

    const usuario =
      await autenticarUsuario(
        email,
        password
      );

    if (!usuario) {
      return res.status(401).json({
        message:
          "Correo o contraseña incorrectos",
      });
    }

    const jwtSecret =
      process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new Error(
        "JWT_SECRET no está configurado"
      );
    }

    const token = jwt.sign(
      {
        id: usuario.id,
        rol: usuario.rol,
      },
      jwtSecret,
      {
        expiresIn: "8h",
      }
    );

    return res.json({
      token,

      usuario: {
        id: usuario.id,
        email: usuario.email,
        nombre: usuario.nombre,
        rol: usuario.rol,
      },
    });
  } catch (error) {
    console.error(
      "Error en login:",
      error
    );

    return res.status(500).json({
      message:
        "Error interno del servidor",
    });
  }
}

export async function me(
  req: Request,
  res: Response
) {
  try {
    const usuarioId =
      req.usuario?.id;

    if (!usuarioId) {
      return res.status(401).json({
        message:
          "No autenticado",
      });
    }

    const usuario =
      await prisma.usuario.findUnique({
        where: {
          id: usuarioId,
        },

        select: {
          id: true,
          email: true,
          nombre: true,
          rol: true,
          activo: true,
        },
      });

    if (
      !usuario ||
      !usuario.activo
    ) {
      return res.status(401).json({
        message:
          "Usuario no válido",
      });
    }

    return res.json({
      usuario: {
        id: usuario.id,
        email: usuario.email,
        nombre: usuario.nombre,
        rol: usuario.rol,
      },
    });
  } catch (error) {
    console.error(
      "Error en /me:",
      error
    );

    return res.status(500).json({
      message:
        "Error interno del servidor",
    });
  }
}