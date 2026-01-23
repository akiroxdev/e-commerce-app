import { Router } from "express";

import { addAddress } from "../controllers/user.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";
import { getAddresses } from "../controllers/user.controller.js";
import { updateAddress } from "../controllers/user.controller.js";
import { deleteAddress } from "../controllers/user.controller.js";
import { removeFromWishlist } from "../controllers/user.controller.js";
import { getWishlist } from "../controllers/user.controller.js";
import { addToWishlist } from "../controllers/user.controller.js";



const router = Router();

router.use(protectRoute)

router.post("/addresses", addAddress)
router.get("/addresses", getAddresses)
router.put("/addresses/:id", updateAddress)
router.delete("/addresses/:id", deleteAddress)


// wishlist routes can be added here similarly
router.post('/wishlist', addToWishlist)
router.get('/wishlist', getWishlist)
router.delete('/wishlist/:productId', removeFromWishlist)



export default router;