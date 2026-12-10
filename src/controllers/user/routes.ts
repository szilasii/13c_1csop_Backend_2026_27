import {Router} from "express"
import { signIn, signUp } from "./userController.ts"

const router: Router = Router()
router.post("/login",signIn)
router.post("/signup",signUp)
export default router