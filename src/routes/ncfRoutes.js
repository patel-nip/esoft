const express = require("express");
const router = express.Router();
const {
    listNCFRanges,
    generateNCF,
    addNCFRange,
} = require("../controllers/ncfController");
const { authRequired } = require("../middleware/authMiddleware");

router.get("/ranges", authRequired, listNCFRanges);
router.post("/generate", authRequired, generateNCF);
router.post("/ranges", authRequired, addNCFRange);

module.exports = router;
