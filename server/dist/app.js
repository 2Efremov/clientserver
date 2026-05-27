import express from "express";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export function createApp() {
    const app = express();
    
    app.get("/", (_req, res) => {
        // Поднимаемся из server/dist в server
        const filePath = join(__dirname, "..", "index.html");
        console.log("Путь к файлу:", filePath);
        res.sendFile(filePath);
    });
    
    return app;
}