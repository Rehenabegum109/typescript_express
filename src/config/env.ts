import dotenv from "dotenv";
import path from "path";

dotenv.config({
    path: path.join(process.cwd(),".env")
});

const confiq ={
    connection_string:process.env.connectionString as string,
}
export default confiq;