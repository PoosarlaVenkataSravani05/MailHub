const mongoose = require("mongoose");

const emailSchema = new mongoose.Schema({
  from: {
    type: String,
    required: true,
  },

  to: {
    type: String,
    required: true,
  },

  subject: {
    type: String,
    default: "",
  },

  message: {
    type: String,
    default: "",
  },

  // 📌 TYPE (VERY IMPORTANT)
  type: {
    type: String,
    enum: ["inbox", "sent", "draft"],
    default: "inbox",
  },

  // 📄 DRAFT
  isDraft: {
    type: Boolean,
    default: false,
  },

  // 👁 READ STATUS
  isRead: {
    type: Boolean,
    default: false,
  },

  // ⭐ STARRED
  isStarred: {
    type: Boolean,
    default: false,
  },

  // 📎 ATTACHMENT
  attachment: {
    fileName: String,
    fileType: String,
  },

  // 🕒 CREATED TIME
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Email", emailSchema);