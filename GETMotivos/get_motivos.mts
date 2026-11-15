//Get
import { METODOS_PERMITIDOS } from "./config/const.mts";
import {
    responderError,
    respuestaNoValido,
    respuestaProhibido
} from "./utils/respuestas.mts";
import { obtenerMotivoPorId, obtenerTodosLosMotivos } from "./services/getMotivoService.mts";
import { obtenerIdMotivo } from "./utils/parametros.mts";

/**
 * Handler (controller) de la lambda de solo lectura de motivos.
 * Solo acepta GET: con el header 'id_motivo' devuelve una motivo,
 * sin el header devuelve el listado completo.
 */

const revisionDeMetodo = (metodo: string): boolean => METODOS_PERMITIDOS.includes(metodo);

export const handler = async (event: any): Promise<unknown> => {
    try {
        const metodo = String(event?.method || event?.httpMethod || "").toUpperCase();
        const headers = event?.headers || event?.header || {};

        if (!revisionDeMetodo(metodo)) {
            return respuestaProhibido("Esta funcion solo permite el metodo GET");
        }

        switch (metodo) {
            case "GET": {
                const id = obtenerIdMotivo(headers);

                if (headers?.id_motivo != null && id === undefined) {
                    return respuestaNoValido("El header 'id_motivo' debe ser un numero valido");
                }

                if (id !== undefined) {
                    return await obtenerMotivoPorId(id);
                }

                return await obtenerTodosLosMotivos();
            }

            default:
                return respuestaProhibido("Esta funcion solo permite el metodo GET");
        }
    } catch (err) {
        return responderError(err);
    }
};
