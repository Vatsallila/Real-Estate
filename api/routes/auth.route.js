import express from "express";
import { google, signup, singOut, singin } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/signup",signup);
router.post("/signin",singin);
router.post("/google",google);
router.get('/signout',singOut);



export default router;