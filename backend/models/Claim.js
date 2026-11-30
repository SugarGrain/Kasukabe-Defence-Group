const mongoose = require("mongoose");

const claimSchema = new mongoose.Schema(
  {
    claimant: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    claimantName: { type: String, required: true },
    claimantEmail: { type: String, required: true },
    itemName: { type: String, required: true },
    proofDescription: { type: String, required: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "recovered"],
      default: "pending",
    },
    adminMessage: { type: String, default: "" },
    handoverNote: { type: String, default: "" },
    recoveredAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Claim", claimSchema);