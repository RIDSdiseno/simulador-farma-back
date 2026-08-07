// src/index.ts

import "dotenv/config";

import {
    app,
} from "./app.js";

/* =========================================================
   CONFIGURACIÓN DEL SERVIDOR
========================================================= */

/**
 * Railway proporciona automáticamente process.env.PORT.
 *
 * En desarrollo local, si PORT no existe,
 * utilizamos el puerto 4000.
 */
const PORT =
    Number(
        process.env.PORT
    ) || 4000;

/* =========================================================
   INICIAR SERVIDOR
========================================================= */

app.listen(
    PORT,
    "0.0.0.0",
    () => {
        console.log(
            `API ejecutándose en puerto ${PORT}`
        );
    }
);