import mongoose from "mongoose";
import Book from "../../model/book.model.js";
import Author from "../../model/author.model.js";

export const createBook = async (data) => {
  const book = new Book(data);
  await book.save();
  return book;
};

export const createAuthor = async (data) => {
  const author = new Author(data);
  await author.save();
  return author;
};

export const createCappedLogs = async () => {
  await mongoose.connection.createCollection("logs", {
    capped: true,
    size: 1048576
  });
  return { ok: 1 };
};

export const createBookIndex = async () => {
  const result = await mongoose.connection.collection("books").createIndex({ title: 1 });
  return result;
};
export const createManyBooks = async (data) => {
  const result = await Book.insertMany(data);
  return result;
};

export const createLog = async (data) => {
  const result = await mongoose.connection.collection("logs").insertOne(data);
  return result;
};

export const updateBook = async (title, data) => {
  const result = await mongoose.connection.collection("books").updateOne(
    { title },
    { $set: data }
  );
  return result;
};
export const getBookByTitle = async (title) => {
  return await Book.findOne({ title });
};

export const getBooksByYear = async (from, to) => {
  return await Book.find({ year: { $gte: Number(from), $lte: Number(to) } });
};

export const getBooksByGenre = async (genre) => {
  return await Book.find({ genres: genre });
};
export const getBooksSkipLimit = async () => {
  return await Book.find().skip(2).limit(3).sort({ _id: 1 });
};
export const getBooksByYearInteger = async () => {
  return await Book.find({ year: { $type: "int" } });
};

export const getBooksExcludeGenres = async () => {
  return await Book.find({ genres: { $nin: ["Horror", "Science Fiction"] } });
};
export const deleteBooksBefore = async (year) => {
  const result = await Book.deleteMany({ year: { $lt: Number(year) } });
  return result;
};

export const aggregateBooks = async () => {
  return await Book.aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $sort: { year: -1 } },
    { $project: { _id: 0, title: 1, author: 1, year: 1, genres: 1 } }
  ]);
};
export const aggregateBooks2 = async () => {
  return await Book.aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $project: { _id: 0, title: 1, author: 1, year: 1 } }
  ]);
};

export const aggregateBooks3 = async () => {
  return await Book.aggregate([
    { $unwind: "$genres" },
    { $project: { _id: 0, title: 1, genres: 1 } }
  ]);
};

export const aggregateBooks4 = async () => {
  return await mongoose.connection.collection("logs").aggregate([
    {
      $lookup: {
        from: "books",
        let: { bookId: { $toObjectId: "$book_id" } },
        pipeline: [
          { $match: { $expr: { $eq: ["$_id", "$$bookId"] } } },
          { $project: { _id: 0, title: 1, author: 1, year: 1 } }
        ],
        as: "book_details"
      }
    },
    { $project: { _id: 0, action: 1, book_details: 1 } }
  ]).toArray();
};