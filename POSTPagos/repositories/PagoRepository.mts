import { randomUUID } from "node:crypto";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { AWS_REGION, TABLA_PAGOS } from "../config/const.mts";
import type { Pago } from "../utils/types.mts";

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
export class PagoRepository {

    /** Inserta un log y devuelve el registro generado por la aplicacion. */
    public async save(pago: Pago): Promise<Pago> {
        const registro: Pago = {
            id_pago: pago.id_pago,
            monto : pago.monto,
            fecha: pago.fecha,
            origen: pago.origen
        };

        await documento.send(new PutCommand({
            TableName: TABLA_PAGOS,
            Item: registro
        }));

        return registro;
    }
}

export const pagoRepository = new PagoRepository();
