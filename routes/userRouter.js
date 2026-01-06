import { Router } from "express";

const router = Router();

router.get("/me", (req, res) => {
    res.json({
        id: 1,
        name: "D.R. Nidhish Reddy",
        email: "nidhish@edu.com",
        age: 21,
        occupation: "UG Student",
        address: "12 Main Street, Indira Nagar, Bengaluru, Karnataka, India",
    });
});

export default router;
