const Claim = require("../models/Claim");

// Student: নিজের claim জমা দেয় (নাম/ইমেইল login থেকে আসে)
exports.createClaim = async (req, res) => {
  try {
    const { itemName, proofDescription } = req.body || {};
    if (!itemName || !proofDescription) {
      return res.status(400).json({ message: "Item name and proof are required" });
    }
    const name = itemName.trim();
    const active = await Claim.find({
      claimant: req.user.id,
      status: { $in: ["pending", "approved"] },
    });
    if (active.some((c) => c.itemName.toLowerCase() === name.toLowerCase())) {
      return res
        .status(400)
        .json({ message: "You already have an active claim for this item" });
    }
    const claim = await Claim.create({
      claimant: req.user.id,
      claimantName: req.user.name,
      claimantEmail: req.user.email,
      itemName: name,
      proofDescription,
    });
    res.status(201).json(claim);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Student: শুধু নিজের claims
exports.getMyClaims = async (req, res) => {
  try {
    const claims = await Claim.find({ claimant: req.user.id }).sort({ createdAt: -1 });
    res.json(claims);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin: সব claims
exports.getAllClaims = async (req, res) => {
  try {
    const claims = await Claim.find().sort({ createdAt: -1 });
    res.json(claims);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin: approve বা reject (বার্তা লাগবে)
exports.updateClaimStatus = async (req, res) => {
  try {
    const { status, adminMessage } = req.body || {};
    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Status must be approved or rejected" });
    }
    if (!adminMessage) {
      return res.status(400).json({ message: "A message for the claimant is required" });
    }
    const claim = await Claim.findById(req.params.id);
    if (!claim) return res.status(404).json({ message: "Claim not found" });
    if (claim.status !== "pending") {
      return res.status(400).json({ message: "Only pending claims can be changed" });
    }
    claim.status = status;
    claim.adminMessage = adminMessage;
    await claim.save();
    res.json(claim);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin: recovered চিহ্নিত করা
exports.recoverClaim = async (req, res) => {
  try {
    const { handoverNote } = req.body || {};
    if (!handoverNote) {
      return res.status(400).json({ message: "Handover note is required" });
    }
    const claim = await Claim.findById(req.params.id);
    if (!claim) return res.status(404).json({ message: "Claim not found" });
    if (claim.status !== "approved") {
      return res.status(400).json({ message: "Only approved claims can be recovered" });
    }
    claim.status = "recovered";
    claim.handoverNote = handoverNote;
    claim.recoveredAt = new Date();
    await claim.save();
    res.json(claim);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};