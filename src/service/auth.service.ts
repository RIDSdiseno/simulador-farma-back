import bcrypt from "bcryptjs";

import { prisma } from "../lib/prisma.js";

export async function autenticarUsuario(
  email: string,
  password: string
) {
  const emailNormalizado =
    email.trim().toLowerCase();

  const usuario =
    await prisma.usuario.findUnique({
      where: {
        email: emailNormalizado,
      },
    });

  console.log(
    "Usuario:",
    usuario
      ? {
        id: usuario.id,
        email: usuario.email,
        activo: usuario.activo,
      }
      : null
  );

  if (!usuario) {
    return null;
  }

  if (!usuario.activo) {
    return null;
  }

  const passwordValida =
    await bcrypt.compare(
      password,
      usuario.password
    );

  console.log(
    "Password válida:",
    passwordValida
  );

  if (!passwordValida) {
    return null;
  }

  return usuario;
}