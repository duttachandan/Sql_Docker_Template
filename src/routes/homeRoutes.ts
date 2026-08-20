import express from 'express'
import { homeController } from '../controller/HomeController';

const router = express.Router();

router.get("/", (req, res) => {
    res.send("What The Hell");
});

router.get("/showuser", homeController.showUser);

export default router;