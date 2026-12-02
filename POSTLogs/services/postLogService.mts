import { COLUMNAS_LOG } from "../config/const.mts";
import { logRepository } from "../repositories/LogRepository.mts";
import type { Log, LogInsert } from "../utils/types.mts";
import { ErrorValidacion } from "../utils/errores.mts";

/**
 * Reglas de tipo por campo del log.
 * Cada regla es [campo, predicado de validez, mensaje de error].
 */
const REGLAS: [keyof LogInsert, (valor: unknown) => boolean, string][] = [
    ["log", (valor) => typeof valor === "string", "El campo 'log' debe ser un texto"]
];

/**
 * Validacion de la carga util de un log.
 * Lanza ErrorValidacion cuando la data no cumple las reglas del negocio.
 */
const validarLog = (log: LogInsert): void => {
    if (!log || typeof log !== "object" || Array.isArray(log)) {
        throw new ErrorValidacion(
            "El cuerpo de la peticion debe ser un objeto JSON con los datos del log"
        );
    }

    const campoAusente = COLUMNAS_LOG.find((campo) => {
        const valor = (log as Record<string, unknown>)[campo];

        return valor === undefined || valor === null || valor === "";
    });

    if (campoAusente) {
        throw new ErrorValidacion(`El campo '${campoAusente}' es obligatorio`);
    }

    const reglaIncumplida = REGLAS.find(
        ([campo, esValido]) => !esValido((log as Record<string, unknown>)[campo])
    );

    if (reglaIncumplida) {
        throw new ErrorValidacion(reglaIncumplida[2]);
    }
};

/**
 * Servicio de la operacion POST: valida la data y la persiste.
 * Recibe el cuerpo de la peticion y devuelve el log creado.
 */
export const registrarLog = async (log: LogInsert): Promise<Log> => {
    validarLog(log);

    return logRepository.save(log);
};
