import { pool } from "../../config/db";
import type { IEvent } from "./event.interface";

// create event;
const create_event = async (payload: IEvent, user: any) => {
    const { title, description, category, date, location, total_seats, price } = payload;

    if (!user) {
        throw { statusCode: 401, message: "Unauthorized access" };
    };

    if (user.role !== "organizer") {
        throw { statusCode: 403, message: "Only organizers can create events" };
    };

  
    if (!title || !description || !category || !date || !location || total_seats === undefined || price === undefined) {
        throw { statusCode: 400, message: "All fields are required" };
    };

    if ( typeof total_seats !== "number" || !Number.isInteger(total_seats) || total_seats <= 0 ) {
        throw { statusCode: 400, message: "Total seats must be greater than 0" };
    };

    if (typeof price !== "number" || !Number.isFinite(price) || price < 0) {
        throw { statusCode: 400, message: "Price must be 0 or greater" };
    };

    if (isNaN(Date.parse(date))) {
        throw { statusCode: 400, message: "Invalid event date" };
    };

    const result = await pool.query(`
        INSERT INTO events ( title, description, category, date, location, total_seats, available_seats, price, organizer_id )
        VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
        RETURNING *
    `, [
        title,
        description,
        category,
        date,
        location,
        total_seats,
        price,
        user.id
    ]);

    return result.rows[0];
};

export const event_service = {
    create_event,
};