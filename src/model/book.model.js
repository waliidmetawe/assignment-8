import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "title is required"],
    minlength: [1, "title cannot be empty"]
  },
  author: String,
  year: Number,
  genres: [String]
});

const Book = mongoose.model("Book", bookSchema);

export default Book;