
import type { JwtPayload } from "jsonwebtoken";
import { pool } from "../../config/db";
import type { IEvent } from "./event.interface";

const create_event = async (payload: IEvent, user: JwtPayload) => {

    const { title, description, category, date, location, total_seats, price } = payload;

    if (!title || !description || !category || !date || !location || total_seats === undefined || price === undefined) {
        throw { statusCode: 400, message: "All fields are required" };
    };


    if (typeof total_seats !== "number" || !Number.isInteger(total_seats) || total_seats <= 0) {
        throw { statusCode: 400, message: "Total seats must be greater than 0" };
    }

    if (typeof price !== "number" || !Number.isFinite(price) || price < 0) {
        throw { statusCode: 400, message: "Price must be 0 or greater" };
    }

    if (typeof date !== "string" || Number.isNaN(Date.parse(date))) {
        throw { statusCode: 400, message: "Invalid event date" };
    }

    const result = await pool.query(`
        INSERT INTO events ( title, description, category, date, location, total_seats, available_seats, price, organizer_id)
        VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
        RETURNING *
        `, [title, description, category, date, location, total_seats, price, user.id]
    );

    return result.rows[0];
};

// get all events;
const get_all_events = async (search?: string) => {

    if (search) {
        const result = await pool.query(`
            SELECT * FROM events
            WHERE title ILIKE $1 OR description ILIKE $1
            ORDER BY created_at DESC
        `, [`%${search}%`]);

        return result.rows;
    };

    const result = await pool.query(`
        SELECT * FROM events
        ORDER BY created_at DESC
    `);

    return result.rows;
};

// get single event by id;
const get_single_event = async (id: string) => {

    if (isNaN(Number(id)) || Number(id) <= 0) {
        throw {
            statusCode: 400,
            message: "Invalid event id"
        };
    };

    const result = await pool.query(`
        SELECT events.*, json_build_object( 'id', users.id, 'name', users.name, 'email', users.email) AS organizer
        FROM events
        JOIN users ON events.organizer_id = users.id
        WHERE events.id = $1
    `, [id]);

    if (result.rowCount === 0) {
        throw { statusCode: 404, message: "Event not found" };
    };

    return result.rows[0];
};

export const event_service = {
    create_event,
    get_all_events,
    get_single_event
};
