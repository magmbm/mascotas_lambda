import { METODOS_PERMITIDOS } from "./config/const.mts";
import { registrarLog } from "./services/postLogService.mts";
import type { LogInsert } from "./utils/types.mts";
import { ErrorValidacion } from "./utils/errores.mts";
import {
    responderError,
    respuestaProhibido
} from "./utils/respuestas.mts";

/**
 * Handler (controller) de la lambda de registro de logs.
 * Solo acepta POST: recibe el body, delega el registro al servicio
 * y devuelve el log creado.
 */

const revisionDeMetodo = (metodo: string): boolean => METODOS_PERMITIDOS.includes(metodo);

const obtenerBody = (event: any): any => {
    const body = event?.body;

    if (typeof body !== "string") {
        return body ?? {};
    }

    if (body.trim() === "") {
        return {};
    }

    try {
        return JSON.parse(body);
    } catch {
        throw new ErrorValidacion("El cuerpo de la peticion no contiene un JSON valido");
    }
};

export const handler = async (event: any): Promise<unknown> => {
    try {
        const metodo = String(event?.method || event?.httpMethod || "").toUpperCase();

        if (!revisionDeMetodo(metodo)) {
            return respuestaProhibido("Esta funcion solo permite el metodo POST");
        }

        const body = obtenerBody(event);

        switch (metodo) {
            case "POST": {
                const log: LogInsert = body;
                const logRegistrado = await registrarLog(log);

                return logRegistrado;
            }

            default:
                return respuestaProhibido("Esta funcion solo permite el metodo POST");
        }
    } catch (err) {
        return responderError(err);
    }
};
