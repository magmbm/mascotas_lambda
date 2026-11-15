import { pool } from "../config/dbConfig.mts";
import { TABLA_MOTIVOS } from "../config/const.mts";
import type { Motivo } from "../utils/types.mts";

const QUERY_OBTENER_POR_ID = `
    SELECT * FROM ${TABLA_MOTIVOS} WHERE id_motivo = $1;
`;

const QUERY_OBTENER_TODOS = `
    SELECT * FROM ${TABLA_MOTIVOS};
`;

/**
 * Repositorio de solo lectura para la tabla motivo.
 * Es el unico lugar donde se conoce el SQL de la entidad.
 */
export class MotivoRepository {

    /** Busca un motivo por su id, o null si no existe. */
    public async findById(id: number): Promise<Motivo | null> {
        const res = await pool.query(QUERY_OBTENER_POR_ID, [id]);

        return res.rows[0] ?? null;
    }

    /** Lista todas los motivos de la tabla. */
    public async findAll(): Promise<Motivo[]> {
        const res = await pool.query(QUERY_OBTENER_TODOS);
        console.log(res.rows);
        return res.rows as Motivo[];
    }
}

export const motivoRepository = new MotivoRepository();
