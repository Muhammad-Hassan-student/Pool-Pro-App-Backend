import express from "express"
import { authMiddleware } from "../middleware/authMiddleware.js"
import * as useCtrl from "../controllers/userController.js"
import userUpload from "../lib/user.multer";

const router = express.Router();

router.get("/me", authMiddleware,useCtrl.me );
router.patch("/me", authMiddleware ,userUpload.single("userAvatar"), useCtrl.updateProfile)

export default router;