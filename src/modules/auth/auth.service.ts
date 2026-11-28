import bcrypt from "bcryptjs";
import { pool } from "../../config/db";
import type { ILogin, IUser } from "./auth.interface";


// user registration;
const userRegistration = async (payload: IUser) => {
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
            RETURNING id, name, email, role, created_at, updated_at
        `, [name.trim(), email.trim().toLowerCase(), hashPassword, role]);

        return result.rows[0];

    } catch (error: any) {
        if (error.code === "23505") {
            throw { statusCode: 409, message: "Email already registered" };
        };

        throw error;
    };
};

// user login ;
const userLoginIntoApplication = async (payload: ILogin) => {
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
        throw {
            statusCode: 401,
            message: "Invalid email or password"
        };
    };

    const matchPassword = await bcrypt.compare(password, user.rows[0].password);

    if (!matchPassword) {
        throw { statusCode: 401, message: "Invalid email or password" };
    };

    // const token = jwt.sign(
    //     {
    //         id: user.rows[0].id,
    //         email: user.rows[0].email,
    //         role: user.rows[0].role
    //     },
    //     config.jwt_secret as string,
    //     { expiresIn: "7d" }
    // );

    const { id, name, email: userEmail, role } = user.rows[0];

    return {
        // token,
        user: {
            id,
            name,
            email: userEmail,
            role
        }
    };
};

export const authService = {
    userRegistration,
    userLoginIntoApplication
}