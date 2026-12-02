import { randomUUID } from "node:crypto";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { AWS_REGION, TABLA_LOGS } from "../config/const.mts";
import type { Log, LogInsert } from "../utils/types.mts";

/**
 * Cliente de DynamoDB reutilizado entre invocaciones de la lambda.
 * Las credenciales las toma automaticamente del rol de ejecucion de Lambda.
 */
const cliente = new DynamoDBClient({ region: AWS_REGION });
const documento = DynamoDBDocumentClient.from(cliente);

/**
 * Repositorio por entidad: es el unico lugar donde se conoce la implementacion
 * de DynamoDB para la tabla logs. Es reutilizable por cualquier servicio.
 */
export class LogRepository {

    /** Inserta un log y devuelve el registro generado por la aplicacion. */
    public async save(log: LogInsert): Promise<Log> {
        const registro: Log = {
            id_log: randomUUID(),
            log: log.log,
            fecha: new Date().toISOString()
        };

        await documento.send(new PutCommand({
            TableName: TABLA_LOGS,
            Item: registro
        }));

        return registro;
    }
}

export const logRepository = new LogRepository();
