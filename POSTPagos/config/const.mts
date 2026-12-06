/**
 * Centralizacion de valores de la aplicacion.
 * Toda la configuracion (tabla de DynamoDB, region, metodos permitidos)
 * debe partir de este archivo.
 */


export const AWS_REGION = "us-east-1";

export const TABLA_PAGOS = "pagos";

export const COLUMNAS_PAGO = [
    "id_pago",
    "monto",
    "fecha",
    "origen"
];

export const METODOS_PERMITIDOS: string[] = ["POST"];
