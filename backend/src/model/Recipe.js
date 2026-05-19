const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      minLength: [3, "Title must be at least 3 characters long"],
      required: true,
    },
    description: {
      type: String,
      minLength: [10, "Description must be at least 10 characters long"],
    },
    ingredients: {
      type: [String],
    },
    steps: mongoose.Schema.objectId,
    duration: {
      value: {
        type: Number,
        min: [1, "Duration must be at least 1 minute"],
        default: 1,
      },
      unit: { type: String, enum: ["minutes", "hours"], default: "minutes" },
    },
    image: String,
    category_id: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  },
  { timestamps: true },
);

const Recipe = mongoose.model("Recipe", recipeSchema);
