import { contactPost } from "../controller/controller.js";
import express from 'express'

const route = express.Router();

route.post('/contactpost',contactPost);
export default route;