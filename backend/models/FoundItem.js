
const mongoose = require("mongoose");

const foundItemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true
    },

    color: {
      type: String,
      default: "",
      trim: true
    },

    location: {
      type: String,
      required: true
    },

    dateFound: {
      type: Date,
      required: true
    },

    description: {
      type: String,
      default: ""
    },

    status: {
      type: String,
      default: "Available"
    },

    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    }
  },

  { timestamps: true }
);

module.exports = mongoose.model("FoundItem", foundItemSchema);
