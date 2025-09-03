const Quiz = require("../models/Quiz.model");
const mongoose = require("mongoose");

exports.createQuiz = async (req, res) => {
  console.log(req.body);
  const q = await Quiz.create(req.body);
  res.status(201).json(q);
};

exports.getQuizzes = async (req, res) => {
  const { class: classFilter, doctorName, page = 1, limit = 50 } = req.query;
  const query = {};
  if (classFilter) query.class = classFilter;
  if (doctorName) query.doctorName = doctorName;
  const skip = (Number(page) - 1) * Number(limit);
  const quizzes = await Quiz.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(Number(limit));
  res.json(quizzes);
};

exports.updateQuiz = async (req, res) => {
  const allowed = ["time", "class", "doctorName", "questions"];
  const payload = {};
  for (const k of allowed)
    if (req.body[k] !== undefined) payload[k] = req.body[k];

  const q = await Quiz.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  });
  if (!q) return res.status(404).json({ message: "Not found" });
  res.json(q);
};

exports.deleteQuiz = async (req, res) => {
  const q = await Quiz.findByIdAndDelete(req.params.id);
  if (!q) return res.status(404).json({ message: "Not found" });
  res.json({ message: "Deleted" });
};

exports.getQuestions = async (req, res) => {
  const { id } = req.params;
  const page = Math.max(1, parseInt(req.query.page || "1", 10));
  let limit = Math.max(1, parseInt(req.query.limit || "1", 10));
  const MAX_LIMIT = 50;
  if (limit > MAX_LIMIT) limit = MAX_LIMIT;
  const skip = (page - 1) * limit;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid quiz id" });
  }
  const objectId = new mongoose.Types.ObjectId(id);

  const agg = await Quiz.aggregate([
    { $match: { _id: objectId } },
    {
      $project: {
        doctorName: 1,
        class: 1,
        time: 1,
        totalQuestions: { $size: { $ifNull: ["$questions", []] } },
        questions: {
          $map: {
            input: { $slice: ["$questions", skip, limit] },
            as: "q",
            in: {
              _id: "$$q._id",
              qut: "$$q.qut",
              options: "$$q.options",
            },
          },
        },
      },
    },
  ]);

  if (!agg || agg.length === 0)
    return res.status(404).json({ message: "Quiz not found" });

  const qDoc = agg[0];
  const totalQuestions = qDoc.totalQuestions || 0;
  const totalPages = Math.max(1, Math.ceil(totalQuestions / limit));

  if (page > totalPages) {
    return res.json({
      quizId: id,
      doctorName: qDoc.doctorName,
      class: qDoc.class,
      time: qDoc.time,
      questions: [],
      totalQuestions,
      page,
      totalPages,
    });
  }

  res.json({
    quizId: id,
    doctorName: qDoc.doctorName,
    class: qDoc.class,
    time: qDoc.time,
    questions: qDoc.questions,
    totalQuestions,
    page,
    totalPages,
  });
};
exports.getQuestionByIndex = async (req, res) => {
  const { id, index } = req.params;
  const idx = parseInt(index, 10);

  if (Number.isNaN(idx) || idx < 0)
    return res
      .status(400)
      .json({ message: "Index must be a non-negative integer" });
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(400).json({ message: "Invalid quiz id" });

  const objectId = new mongoose.Types.ObjectId(id);

  const agg = await Quiz.aggregate([
    { $match: { _id: objectId } },
    {
      $project: {
        doctorName: 1,
        class: 1,
        time: 1,
        totalQuestions: { $size: { $ifNull: ["$questions", []] } },
        question: {
          $let: {
            vars: { q: { $arrayElemAt: ["$questions", idx] } },
            in: {
              _id: "$$q._id",
              qut: "$$q.qut",
              options: "$$q.options",
            },
          },
        },
      },
    },
  ]);

  if (!agg || agg.length === 0)
    return res.status(404).json({ message: "Quiz not found" });
  const doc = agg[0];
  if (!doc.question || doc.question.qut == null)
    return res.status(404).json({ message: "Question index out of range" });

  res.json({
    quizId: id,
    doctorName: doc.doctorName,
    class: doc.class,
    time: doc.time,
    question: doc.question,
    index: idx,
    totalQuestions: doc.totalQuestions,
  });
};

exports.submitAnswer = async (req, res) => {
  const { id, qId } = req.params;
  const answer = req.body?.answer;

  if (
    !mongoose.Types.ObjectId.isValid(id) ||
    !mongoose.Types.ObjectId.isValid(qId)
  ) {
    return res.status(400).json({ message: "Invalid quiz or question id" });
  }
  if (typeof answer !== "number" || answer < 0 || answer > 3) {
    return res
      .status(400)
      .json({ message: "answer must be an index between 0 and 3" });
  }

  const quizObjectId = new mongoose.Types.ObjectId(id);
  const qObjectId = new mongoose.Types.ObjectId(qId);

  const agg = await Quiz.aggregate([
    { $match: { _id: quizObjectId } },
    {
      $project: {
        question: {
          $arrayElemAt: [
            {
              $filter: {
                input: "$questions",
                as: "q",
                cond: { $eq: ["$$q._id", qObjectId] },
              },
            },
            0,
          ],
        },
      },
    },
  ]);

  if (!agg || agg.length === 0 || !agg[0].question) {
    return res.status(404).json({ message: "Quiz or question not found" });
  }

  const question = agg[0].question;

  const isCorrect = question.correctAns === answer;

  return res.json({ correct: !!isCorrect });
};
exports.addQuestions = async (req, res) => {
  const { questions } = req.body;
  const q = await Quiz.findById(req.params.id);
  if (!q) return res.status(404).json({ message: "Not found" });
  q.questions.push(...questions);
  await q.save();
  res.json(q);
};

exports.updateQuestion = async (req, res) => {
  const { id, qId } = req.params;
  const quiz = await Quiz.findById(id);
  if (!quiz) return res.status(404).json({ message: "Quiz not found" });

  const question = quiz.questions.id(qId);
  if (!question) return res.status(404).json({ message: "Question not found" });

  if (req.body.qut !== undefined) question.qut = req.body.qut;
  if (req.body.options !== undefined) question.options = req.body.options;
  if (req.body.correctAns !== undefined)
    question.correctAns = req.body.correctAns;

  await quiz.save();
  res.json(quiz);
};
