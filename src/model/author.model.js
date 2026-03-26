import mongoose from "mongoose";

const authorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "name is required"]
  },
  nationality: {
    type: String
  }
});

const Author = mongoose.model("Author", authorSchema);

export default Author;