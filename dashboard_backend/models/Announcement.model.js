const mongoose = require("mongoose");

const AnnouncementSchema = new mongoose.Schema(
  {
    doctorName: { type: String, required: true },
    class: { type: String, required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Announcement", AnnouncementSchema);
