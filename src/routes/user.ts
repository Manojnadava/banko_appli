
import express from "express";
import { loginUser } from "../controllers/user.js";

const routes= express.Router();

routes.post('/login', loginUser)   // / preciding slash before urllogi is must



export default routes;