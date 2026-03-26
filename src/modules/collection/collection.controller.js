import { Router } from "express";
import { 
    createBook,
    createAuthor,
    createCappedLogs, 
    createBookIndex,
    createManyBooks,
    updateBook,
    createLog,
    getBookByTitle,
    getBooksByYear,
    getBooksByGenre,
    getBooksSkipLimit,
    getBooksByYearInteger,
    getBooksExcludeGenres,
    deleteBooksBefore,
    aggregateBooks ,
    aggregateBooks2,
    aggregateBooks3,
    aggregateBooks4
} from "./collection.service.js";
const router = Router();

router.post("/books", async (req, res, next) => {

    const book = await createBook(req.body);
    if(!book) 
        res.status(400).json({ message: error.message });
    res.status(201).json({ message:"created successfuly",success:true,data:{book} }); 
});
router.post("/authors", async (req, res, next) => {
  try {
    const author = await createAuthor(req.body);
    res.status(201).json({ acknowledged: true, insertedId: author._id });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
router.post("/logs/capped", async (req, res, next) => {
  try {
    const result = await createCappedLogs();
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
router.post("/books/index", async (req, res, next) => {
  try {
    const result = await createBookIndex();
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
export const bookRouter = Router();

bookRouter.post("/", async (req, res, next) => {
  try {
    const book = await createBook(req.body);
    res.status(201).json({ acknowledged: true, insertedId: book._id });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
bookRouter.post("/batch", async (req, res, next) => {
  try {
    const result = await createManyBooks(req.body);
    res.status(201).json({ acknowledged: true, insertedIds: result.map((b, i) => ({ [i]: b._id })).reduce((a, b) => ({ ...a, ...b }), {}) });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

bookRouter.patch("/:title", async (req, res, next) => {
  try {
    const result = await updateBook(req.params.title, req.body);
    res.status(200).json({ acknowledged: result.acknowledged, matchedCount: result.matchedCount, modifiedCount: result.modifiedCount });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
export const logRouter = Router();

logRouter.post("/", async (req, res, next) => {
  try {
    const result = await createLog(req.body);
    res.status(201).json({ acknowledged: result.acknowledged, insertedId: result.insertedId });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
bookRouter.get("/title", async (req, res, next) => {
  try {
    const book = await getBookByTitle(req.query.title);
    res.status(200).json(book);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

bookRouter.get("/year", async (req, res, next) => {
  try {
    const books = await getBooksByYear(req.query.from, req.query.to);
    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

bookRouter.get("/genre", async (req, res, next) => {
  try {
    const books = await getBooksByGenre(req.query.genre);
    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
bookRouter.get("/skip-limit", async (req, res, next) => {
  try {
    const books = await getBooksSkipLimit();
    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
bookRouter.get("/year-integer", async (req, res, next) => {
  try {
    const books = await getBooksByYearInteger();
    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

bookRouter.get("/exclude-genres", async (req, res, next) => {
  try {
    const books = await getBooksExcludeGenres();
    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
bookRouter.delete("/before-year", async (req, res, next) => {
  try {
    const result = await deleteBooksBefore(req.query.year);
    res.status(200).json({ acknowledged: result.acknowledged, deletedCount: result.deletedCount });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

bookRouter.get("/aggregate1", async (req, res, next) => {
  try {
    const books = await aggregateBooks();
    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
bookRouter.get("/aggregate2", async (req, res, next) => {
  try {
    const books = await aggregateBooks2();
    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

bookRouter.get("/aggregate3", async (req, res, next) => {
  try {
    const books = await aggregateBooks3();
    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

bookRouter.get("/aggregate4", async (req, res, next) => {
  try {
    const books = await aggregateBooks4();
    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


export const collectionRouter = router;

export default router;