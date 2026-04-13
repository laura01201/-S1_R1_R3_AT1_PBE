import express from "express";
import CategorysController from "../controllers/CategoryControllers.js";

const router = express.Router();

router.get("/", CategorysController.index);
router.post("/", CategorysController.store);
router.put("/:id", CategorysController.update);
router.delete("/:id", CategorysController.destroy);

export default router;
