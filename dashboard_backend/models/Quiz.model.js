const mongoose = require("mongoose");

const OptionArray = {
  type: [String],
  validate: {
    validator: function (v) {
      return v.length === 4;
    },
    message: "Each question must have exactly 4 options.",
  },
};

const QuestionSchema = new mongoose.Schema(
  {
    qut: { type: String, required: true },
    options: OptionArray,
    correctAns: {
      type: Number,
      required: true,
      min: 0,
      max: 3,
      select: false,
    },
  },
  { _id: true }
);

const QuizSchema = new mongoose.Schema(
  {
    doctorName: { type: String, required: true },
    class: { type: String, required: true },
    time: { type: Number, required: true }, // in min
    questions: { type: [QuestionSchema], default: [] },
    questionCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// update questionCount
QuizSchema.pre("save", function (next) {
  this.questionCount = Array.isArray(this.questions)
    ? this.questions.length
    : 0;
  next();
});

QuizSchema.pre("findOneAndUpdate", function (next) {
  const update = this.getUpdate();
  if (!update) return next();
  if (update.questions) {
    update.questionCount = Array.isArray(update.questions)
      ? update.questions.length
      : 0;
  }
  next();
});

module.exports = mongoose.model("Quiz", QuizSchema);
