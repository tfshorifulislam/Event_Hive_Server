import jwt, {} from "jsonwebtoken";
import config from "../config/env";
import { pool } from "../config/db";
const auth = (...roles) => {
    return async (req, res, next) => {
        try {
            const token = req.headers.authorization;
            if (!token) {
                return res.status(401).json({
                    success: false,
                    message: "Unauthorized access!!"
                });
            }
            ;
            const decode = jwt.verify(token, config.jwt_secret);
            const user = await pool.query(`
                SELECT * FROM users
                WHERE email = $1
                `, [decode.email]);
            if (user.rowCount === 0) {
                return res.status(404).json({
                    success: false,
                    message: "User not found!!",
                });
            }
            ;
            if (roles.length && !roles.includes(user.rows[0].role)) {
                return res.status(401).json({
                    success: false,
                    message: "Unauthorized access!!",
                });
            }
            req.user = decode;
            next();
        }
        catch (error) {
            next(error);
        }
    };
};
export default auth;
//# sourceMappingURL=auth.middleware.js.map