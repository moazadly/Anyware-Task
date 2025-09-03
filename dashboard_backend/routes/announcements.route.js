const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/announcements.controller.js");
const asyncHandler = require("../middleware/asyncHandler.js");

router.post("/", asyncHandler(ctrl.createAnnouncement));
router.get("/", asyncHandler(ctrl.getAnnouncements));
router.get("/:id", asyncHandler(ctrl.getAnnouncementById));
router.put("/:id", asyncHandler(ctrl.updateAnnouncement));
router.delete("/:id", asyncHandler(ctrl.deleteAnnouncement));

module.exports = router;
