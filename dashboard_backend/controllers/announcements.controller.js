const Announcement = require("../models/Announcement.model.js");

exports.createAnnouncement = async (req, res) => {
  const doc = await Announcement.create(req.body);
  res.status(201).json(doc);
};

exports.getAnnouncements = async (req, res) => {
  const { class: classFilter, read, page = 1, limit = 50 } = req.query;

  const query = {};
  if (classFilter) query.class = classFilter;
  if (read !== undefined) query.read = read === "true";

  const skip = (Number(page) - 1) * Number(limit);
  const announcements = await Announcement.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(Number(limit));
  res.json(announcements);
};

exports.getAnnouncementById = async (req, res) => {
  const a = await Announcement.findById(req.params.id);
  if (!a) return res.status(404).json({ message: "Not found" });
  res.json(a);
};

exports.updateAnnouncement = async (req, res) => {
  const a = await Announcement.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!a) return res.status(404).json({ message: "Not found" });
  res.json(a);
};

exports.deleteAnnouncement = async (req, res) => {
  const a = await Announcement.findByIdAndDelete(req.params.id);
  if (!a) return res.status(404).json({ message: "Not found" });
  res.json({ message: "Deleted" });
};
