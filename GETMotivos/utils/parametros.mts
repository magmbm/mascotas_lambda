/**
 * Extraccion de parametros desde el evento recibido por la lambda.
 */
export const obtenerIdMotivo = (headers: any): number | undefined => {
    const id = headers?.id_motivo ?? headers?.["id_motivo"];

    if (id === undefined || id === null || id === "") {
        return undefined;
    }

    const idNumero = parseInt(String(id), 10);

    return Number.isNaN(idNumero) ? undefined : idNumero;
};
