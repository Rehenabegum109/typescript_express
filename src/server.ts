import config from "./config/config";
import { initDB } from "./db";
import app from "./app";

const main = async () => {
  try {
    await initDB();

    app.listen(config.port, () => {
      console.log(`Server running on port ${config.port} 🚀`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

main();