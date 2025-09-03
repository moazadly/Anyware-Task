module.exports = function validateQuestionPayload(req, res, next) {
  const { questions, question } = req.body;

  const check = (q) => {
    if (!q.qut || typeof q.qut !== "string")
      return "Question text (qut) is required";
    if (!Array.isArray(q.options) || q.options.length !== 4)
      return "Options must be an array of 4 strings";
    if (
      typeof q.correctAns !== "number" ||
      q.correctAns < 0 ||
      q.correctAns > 3
    )
      return "correctAns must be an index 0-3";
    return null;
  };

  if (questions) {
    if (!Array.isArray(questions) || questions.length === 0) {
      return res
        .status(400)
        .json({ message: "questions must be non-empty array" });
    }
    for (const q of questions) {
      const e = check(q);
      if (e) return res.status(400).json({ message: e });
    }
  }

  if (question) {
    const e = check(question);
    if (e) return res.status(400).json({ message: e });
  }

  next();
};
