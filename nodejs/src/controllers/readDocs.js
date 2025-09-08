import express from "express";
import fs from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

import response from "../utils/response.js";

const router = express.Router();

router.get("/demo", async (req, res) => {
  try {
    const data = await fs.promises.readFile(resolve(__dirname, "../../docs/weather.md"), "utf-8");
    res.send(response.success(data));
  } catch (error) {
    res.send(response.fail(error.message));
  }
});

export default router;
