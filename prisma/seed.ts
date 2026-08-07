import bcrypt from "bcryptjs";

import { prisma } from "../src/lib/prisma.js";

async function main() {
  const passwordHash =
    await bcrypt.hash(
      "admin123",
      10
    );

  const admin =
    await prisma.usuario.upsert({
      where: {
        email:
          "admin@simulador.cl",
      },

      update: {
        nombre:
          "Administrador",

        password:
          passwordHash,

        rol:
          "ADMIN",

        activo:
          true,
      },

      create: {
        nombre:
          "Administrador",

        email:
          "admin@simulador.cl",

        password:
          passwordHash,

        rol:
          "ADMIN",

        activo:
          true,
      },
    });

  console.log(
    "Administrador creado/actualizado:"
  );

  console.log({
    id: admin.id,
    email: admin.email,
    nombre: admin.nombre,
    rol: admin.rol,
  });
}

main()
  .catch((error) => {
    console.error(error);

    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });