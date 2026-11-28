import path from "path";
import dotenv from "dotenv";
dotenv.config({
    path: path.join(process.cwd(), ".env"),
});
const config = {
    port: process.env.PORT,
    connection_string: process.env.DATABASE_URL,
    jwt_secret: process.env.JWT_SECRET,
};
export default config;
//# sourceMappingURL=env.js.map