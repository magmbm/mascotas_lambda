import { COLUMNAS_PAGO } from "../config/const.mts";
import { pagoRepository } from "../repositories/PagoRepository.mts";
import type { Pago } from "../utils/types.mts";
import { ErrorValidacion } from "../utils/errores.mts";

/**
 * Reglas de tipo por campo del pago.
 * Cada regla es [campo, predicado de validez, mensaje de error].
 */
const REGLAS: [keyof Pago, (valor: unknown) => boolean, string][] = [
    ["origen", (valor) => typeof valor === "string", "El campo 'origen' debe ser un texto"],
    ["fecha", (valor) => typeof valor === "string", "El campo 'fecha' debe ser un texto"],
    ["monto", (valor) => typeof valor === "number", "El campo 'monto' debe ser un numero"],
    ["id_pago", (valor) => typeof valor === "string", "El campo 'id_pago' debe ser un string"],
];

/**
 * Validacion de la carga util de un pago.
 * Lanza ErrorValidacion cuando la data no cumple las reglas del negocio.
 */
const validarpago = (pago: Pago): void => {
    if (!pago || typeof pago !== "object" || Array.isArray(pago)) {
        throw new ErrorValidacion(
            "El cuerpo de la peticion debe ser un objeto JSON con los datos del pago"
        );
    }

    const campoAusente = COLUMNAS_PAGO.find((campo) => {
        const valor = (pago as Record<string, unknown>)[campo];

        return valor === undefined || valor === null || valor === "";
    });

    if (campoAusente) {
        throw new ErrorValidacion(`El campo '${campoAusente}' es obligatorio`);
    }

    const reglaIncumplida = REGLAS.find(
        ([campo, esValido]) => !esValido((pago as Record<string, unknown>)[campo])
    );

    if (reglaIncumplida) {
        throw new ErrorValidacion(reglaIncumplida[2]);
    }
};

/**
 * Servicio de la operacion POST: valida la data y la persiste.
 * Recibe el cuerpo de la peticion y devuelve el pago creado.
 */
export const registrarPago = async (pago: Pago): Promise<Pago> => {
    validarpago(pago);

    return pagoRepository.save(pago);
};
