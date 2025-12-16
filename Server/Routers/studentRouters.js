import express from "express";
const router = express.Router();

import { Enquiry } from "../controller/studentController.js";

router.post("/enquiry", Enquiry);

export default router;
