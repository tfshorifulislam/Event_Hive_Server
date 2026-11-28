import { pool } from "../../config/db";
import type { i_user } from "../auth/auth.interface";

// create event;
const create_event = async (payload: any ) => {
    const {title, description, category, date, location, total_seats, price} = payload;
    const result = await pool.query(`
        INSERT INTO users (title, description, category, date, location, total_seats, price)
        VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *
        `, [title, description, category, date, location, total_seats, price]);

    return result;
};

export const event_service = {
    create_event,
};