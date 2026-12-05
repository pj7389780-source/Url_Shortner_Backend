import express from 'express'
import { createshortURLController, deleteURLController, getallURLController } from '../controller/url.controller.js';
const router = express.Router();
router.post("/", createshortURLController);
router.get("/", getallURLController);
router.delete("/:id", deleteURLController);
export default router;