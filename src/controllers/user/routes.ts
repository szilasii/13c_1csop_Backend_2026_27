import {Router} from "express"
import { signIn, signUp, userData } from "./userController.ts"
import authenticate from "../../middleware/auth.ts"

const router: Router = Router()
router.post("/login",signIn)
router.post("/signup",signUp)
router.get("/user",authenticate,userData)
export default router