import dotenv from "dotenv";
import path from "path";

dotenv.config({
    path: path.join(process.cwd(),".env")
});

const config ={
      port: Number(process.env.PORT),
    connection_string:process.env.connectionString as string,
    secret:process.env.JWT_SECRET,
     node_env: process.env.NODE_ENV,
   
}
export default config;