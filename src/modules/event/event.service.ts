
import type { JwtPayload } from "jsonwebtoken";
import { pool } from "../../config/db";
import type { IAuthUser, IEvent, IUpdateEvent } from "./event.interface";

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


// update event;
const update_event = async (id: string, payload: IUpdateEvent, user: JwtPayload) => {

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const event = await client.query(`
            SELECT * FROM events
            WHERE id = $1
            FOR UPDATE
        `, [id]);

        if (event.rowCount === 0) {
            throw { statusCode: 404, message: "Event not found" };
        };

        if (event.rows[0].organizer_id !== user.id) {
            throw { statusCode: 403, message: "You are not allowed to update this event" };
        };

        const allowed_fields = ["title", "description", "category", "date", "location", "total_seats", "price"];

        const fields = Object.keys(payload);

        if (fields.length === 0) {
            throw { statusCode: 400, message: "At least one field is required" };
        };

        if (fields.some(field => !allowed_fields.includes(field))) {
            throw { statusCode: 400, message: "Invalid update field" };
        };

        const { title, description, category, date, location, total_seats, price } = payload;

        if (title !== undefined && (typeof title !== "string" || !title.trim())) {
            throw { statusCode: 400, message: "Invalid title" };
        };

        if (description !== undefined && (typeof description !== "string" || !description.trim())) {
            throw { statusCode: 400, message: "Invalid description" };
        };

        if (category !== undefined && (typeof category !== "string" || !category.trim())) {
            throw { statusCode: 400, message: "Invalid category" };
        };

        if (location !== undefined && (typeof location !== "string" || !location.trim())) {
            throw { statusCode: 400, message: "Invalid location" };
        };

        if (date !== undefined && (typeof date !== "string" || isNaN(Date.parse(date)))) {
            throw { statusCode: 400, message: "Invalid event date" };
        };

        if (total_seats !== undefined && (!Number.isInteger(total_seats) || total_seats <= 0)) {
            throw { statusCode: 400, message: "Total seats must be greater than 0" };
        };

        if (price !== undefined && (!Number.isFinite(price) || price < 0)) {
            throw { statusCode: 400, message: "Price must be 0 or greater" };
        };

        // 5. Calculate available seats
        let available_seats: number | undefined;

        if (total_seats !== undefined) {
            const sold_result = await client.query(`
                SELECT COALESCE(SUM(tickets_booked), 0) AS sold
                FROM bookings
                WHERE event_id = $1 AND status = 'confirmed'
            `, [id]);

            const sold = Number(sold_result.rows[0].sold);

            available_seats = total_seats - sold;

            if (available_seats < 0) {
                throw { statusCode: 400, message: "Total seats cannot be less than tickets already sold" };
            };
        };

        const update_fields: Record<string, string> = {
            title: "title",
            description: "description",
            category: "category",
            date: "date",
            location: "location",
            total_seats: "total_seats",
            price: "price"
        };

        const values: unknown[] = [];
        const set_query: string[] = [];

        Object.entries(payload).forEach(([key, value]) => {
            values.push(typeof value === "string" ? value.trim() : value);
            set_query.push(`${update_fields[key]} = $${values.length}`);
        });

        // 7. Update available seats if total_seats is provided
        if (available_seats !== undefined) {
            values.push(available_seats);
            set_query.push(`available_seats = $${values.length}`);
        };

        values.push(id);

        const result = await client.query(`
            UPDATE events
            SET ${set_query.join(", ")},
            updated_at = NOW()
            WHERE id = $${values.length}
            RETURNING *
        `, values);

        await client.query("COMMIT");

        return result.rows[0];

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    };
};



const delete_event = async (id: string, user: JwtPayload) => {

    const event = await pool.query(
        `SELECT * FROM events
        WHERE id = $1`, [id]
    );

    if (!event.rowCount) {
        throw { statusCode: 404, message: "Event not found" };
    };

    if (event.rows[0].organizer_id !== user.id) {
        throw { statusCode: 403, message: "You are not allowed to delete this event" };
    };

    const booking = await pool.query(`
        SELECT id FROM bookings
        WHERE event_id = $1 AND status = 'confirmed'
        `,[id]
    );

    if (booking.rowCount) {
        throw { statusCode: 400, message: "Cannot delete event with confirmed bookings" };
    };

    await pool.query(`
        DELETE FROM events
        WHERE id = $1
        `, [id]
    );

    return null;
};


export const event_service = {
    create_event,
    get_all_events,
    get_single_event,
    update_event,
    delete_event
};
