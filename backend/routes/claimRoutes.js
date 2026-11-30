const express = require("express");
const { protect, adminOnly, userOnly } = require("../middleware/auth");
const {
  createClaim,
  getMyClaims,
  getAllClaims,
  updateClaimStatus,
  recoverClaim,
} = require("../controllers/claimController");

const router = express.Router();

router.post("/", protect, userOnly, createClaim);
router.get("/mine", protect, userOnly, getMyClaims);
router.get("/", protect, adminOnly, getAllClaims);
router.patch("/:id/status", protect, adminOnly, updateClaimStatus);
router.patch("/:id/recover", protect, adminOnly, recoverClaim);

module.exports = router;