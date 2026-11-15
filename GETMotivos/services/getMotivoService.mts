import { motivoRepository } from "../repositories/MotivoRepository.mts";
import type { Motivo } from "../utils/types.mts";
import { ErrorNoEncontrado, ErrorValidacion } from "../utils/errores.mts";

/**
 * Servicio de la operacion GET: devuelve una motivo por su id.
 * Recibe una primitiva (id) y devuelve la motivo encontrada.
 */
export const obtenerMotivoPorId = async (id: number): Promise<Motivo> => {
    if (!id || id <= 0) {
        throw new ErrorValidacion("El id del motivo debe ser un numero valido");
    }

    const motivo = await motivoRepository.findById(id);

    if (!motivo) {
        throw new ErrorNoEncontrado(`No existe un motivo con la id ${id}`);
    }

    return motivo;
};

/**
 * Servicio de la operacion GET: devuelve el listado completo de motivos.
 */
export const obtenerTodosLosMotivos = async (): Promise<Motivo[]> => {
    return motivoRepository.findAll();
};
