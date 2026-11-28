import type { JwtPayload } from "jsonwebtoken";
import type { ICreateBooking } from "./booking.interface";
import { pool } from "../../config/db";

const create_booking = async (payload: ICreateBooking, user: JwtPayload) => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const { event_id, tickets_booked } = payload;

        if (!event_id || !Number.isInteger(event_id) || event_id <= 0 || !Number.isInteger(tickets_booked) || tickets_booked <= 0) {
            throw { statusCode: 400, message: "Invalid booking information" };
        }

        const event = await client.query(
            `SELECT * FROM events
            WHERE id = $1 FOR UPDATE
            `, [event_id]
        );

        if (!event.rowCount) {
            throw { statusCode: 404, message: "Event not found" }
        };

        if (event.rows[0].organizer_id === user.id) {
            throw { statusCode: 403, message: "You cannot book your own event" }
        }

        if (new Date(event.rows[0].date) <= new Date()) {
            throw { statusCode: 400, message: "Event has already passed" }
        }

        if (event.rows[0].available_seats < tickets_booked) {
            throw { statusCode: 400, message: "Insufficient available seats" }
        }

        const total_price = Number(event.rows[0].price) * tickets_booked;

        await client.query(`
            UPDATE events SET
            available_seats = available_seats - $1 WHERE id = $2
            `, [tickets_booked, event_id]
        );

        const result = await client.query(
            `INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price, status)
             VALUES ($1, $2, $3, $4, 'confirmed')
             RETURNING *`,
            [event_id, user.id, tickets_booked, total_price]
        );

        await client.query("COMMIT");

        return result.rows[0];

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }
};




const get_user_bookings = async (user: JwtPayload) => {

    const result = await pool.query(
        `
        SELECT b.id,
        json_build_object( 'id', e.id, 'title', e.title, 'date', e.date, 'location', e.location ) AS event,
        b.tickets_booked, b.total_price, b.status, b.created_at
        FROM bookings AS b
        JOIN events AS e ON b.event_id = e.id
        WHERE b.attendee_id = $1
        ORDER BY b.created_at DESC
        `, [user.id]
    );

    return result.rows;
};


const cancel_booking = async (id: string, user: JwtPayload) => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            throw { statusCode: 400, message: "Invalid booking id" };
        }

        const booking = await client.query(`
            SELECT b.*, e.date
            FROM bookings AS b
            JOIN events AS e ON b.event_id = e.id
            WHERE b.id = $1
            FOR UPDATE OF b, e
        `, [id]);

        if (booking.rowCount === 0) {
            throw { statusCode: 404, message: "Booking not found" };
        }

        const booking_data = booking.rows[0];

        if (booking_data.attendee_id !== user.id) {
            throw { statusCode: 403, message: "You are not allowed to cancel this booking" };
        }

        if (booking_data.status === "cancelled") {
            throw { statusCode: 409, message: "Booking is already cancelled" };
        }

        if (new Date(booking_data.date) <= new Date()) {
            throw { statusCode: 400, message: "Cannot cancel booking after the event has started" };
        }

        await client.query(`
            UPDATE bookings
            SET status = 'cancelled',
            updated_at = NOW()
            WHERE id = $1
        `, [id]);

        await client.query(`
            UPDATE events
            SET available_seats = available_seats + $1
            WHERE id = $2
        `, [booking_data.tickets_booked, booking_data.event_id]);

        const result = await client.query(
            `SELECT * FROM bookings
            WHERE id = $1
            `,[id]
        );

        await client.query("COMMIT");

        return result.rows[0];

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }
};


export const booking_service = {
    create_booking,
    get_user_bookings,
    cancel_booking
}