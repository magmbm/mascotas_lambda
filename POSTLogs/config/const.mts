/**
 * Centralizacion de valores de la aplicacion.
 * Toda la configuracion (tabla de DynamoDB, region, metodos permitidos)
 * debe partir de este archivo.
 */

// --- DynamoDB (AWS) ---
// La region se toma del entorno que AWS Lambda inyecta automaticamente.
export const AWS_REGION = process.env.AWS_REGION || "us-east-1";

// Nombre de la tabla. Se puede sobreescribir con la variable de entorno LOGS_TABLE.
export const TABLA_LOGS = process.env.LOGS_TABLE || "logs";

// --- Atributos de la tabla logs ---
// id_log (partition key) y fecha los genera la aplicacion.
export const COLUMNAS_LOG = [
    "log"
];

// --- Metodos HTTP soportados por la lambda ---
export const METODOS_PERMITIDOS: string[] = ["POST"];
