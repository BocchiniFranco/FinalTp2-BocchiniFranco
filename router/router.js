import { Router } from "express";
import controller from "../container/container.js";







const router = Router();

router.get("/", controller.getAll);
//router.get("/:id", )
//router.post("/", )
//router.put("/id", )
//router.delete("/id", )



export default router;