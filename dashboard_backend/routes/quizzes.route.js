const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/quizzes.controller.js");
const asyncHandler = require("../middleware/asyncHandler.js");
const validateQ = require("../middleware/validateQuizQuestions.js");

router.post("/", validateQ, asyncHandler(ctrl.createQuiz));
router.get("/", asyncHandler(ctrl.getQuizzes));
router.get("/:id", asyncHandler(ctrl.getQuestions));
router.put("/:id", validateQ, asyncHandler(ctrl.updateQuiz));
router.delete("/:id", asyncHandler(ctrl.deleteQuiz));
router.post("/:id/questions", validateQ, asyncHandler(ctrl.addQuestions));
router.get("/:id/questions/:index", asyncHandler(ctrl.getQuestionByIndex));
router.post("/:id/questions/:qId/submit", asyncHandler(ctrl.submitAnswer));
router.put("/:id/questions/:qId", validateQ, asyncHandler(ctrl.updateQuestion));

module.exports = router;
