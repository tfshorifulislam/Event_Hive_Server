import bcrypt from "bcryptjs";
import { pool } from "../../config/db";
import type { i_login, i_user } from "./auth.interface";
import config from "../../config/env";
import jwt, { type JwtPayload } from "jsonwebtoken";


// user registration;
const user_registration = async (payload: i_user) => {
    const { name, email, password, role } = payload;

    if (!name || !email || !password) {
        throw { statusCode: 400, message: "All fields are required" };
    };

    if (role !== undefined && !["attendee", "organizer"].includes(role)) {
        throw { statusCode: 400, message: "Role must be attendee or organizer" };
    };

    const hashPassword = await bcrypt.hash(password, 10);

    try {
        const result = await pool.query(`
            INSERT INTO users (name, email, password, role)
            VALUES ($1, $2, $3, COALESCE($4, 'attendee'))
            RETURNING *
        `, [name.trim(), email.trim().toLowerCase(), hashPassword, role]);

        delete result.rows[0].password;
        return result.rows[0];

    } catch (error: any) {
        if (error.code === "23505") {
            throw { statusCode: 409, message: "Email already registered" };
        };

        throw error;
    };
};



// user login ;
const user_login_into_application = async (payload: i_login) => {
    const { email, password } = payload;

    if (!email || !password) {
        throw {
            statusCode: 400,
            message: "All fields are required"
        };
    };

    const user = await pool.query(`
        SELECT * FROM users
        WHERE email = $1
    `, [email]);

    if (user.rowCount === 0) {
        throw { statusCode: 401, message: "Invalid email or password" };
    };

    const matchPassword = await bcrypt.compare(password, user.rows[0].password);

    if (!matchPassword) {
        throw { statusCode: 401, message: "Invalid email or password" };
    };

    const jwtPayload = {
        id: user.rows[0].id,
        name: user.rows[0].name,
        email: user.rows[0].email,
        role: user.rows[0].role,
    }

    const accessToken = jwt.sign(jwtPayload, config.jwt_secret, { expiresIn: "1h", });

    const { id, name, email: userEmail, role } = user.rows[0];

    return {
        token : accessToken,
        user: {
            id,
            name,
            email: userEmail,
            role
        }
    };
};

export const auth_service = {
    user_registration,
    user_login_into_application
}