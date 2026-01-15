const router = require("express").Router();
const User = require("../models/user");
const Book = require("../models/book");
const jwt = require("jsonwebtoken");
const {authenticateToken} = require("../routes/userAuth");

//Admins can add, update, and delete books.
//Add book - Admin
router.post("/add-book", authenticateToken, async(req, res) => {
    try {
        const {id} = req.headers;
        const user = await User.findById(id);
        //Check if the user is admin
        if(user.role !== "admin"){
            return res.status(400).json({message: "Access denied. Admins only"});
        }

        const newBook = new Book({
            url: req.body.url,
            title: req.body.title,
            author: req.body.author,
            price: req.body.price,
            desc: req.body.desc,
            language: req.body.language
        });
        
        await newBook.save();
        return res.status(201).json({message: "Book added successfully"});

    } catch (error) {
        res.status(500).json({message: "Internal Server Error"});
    }
});

//Update book
router.put("/update-book", authenticateToken, async(req, res) => {
    try {
        const {bookid} = req.headers;
        await Book.findByIdAndUpdate(bookid, {
            url: req.body.url,
            title: req.body.title,
            author: req.body.author,
            price: req.body.price,
            desc: req.body.desc,
            language: req.body.language
        });

        return res.status(200).json({message: "Book updated successfully"});

    } catch (error) {
        res.status(500).json({message: "An error occurred while updating the book"});
    }
});

//Delete book
router.delete("/delete-book", authenticateToken, async(req, res) => {
    try {
        const {bookid} = req.headers;
        await Book.findByIdAndDelete(bookid);
        return res.status(200).json({message: "Book deleted successfully"});
    } catch (error) {
        res.status(500).json({message: "An error occurred while deleting the book"});
    }
});

//Public api(public users) can view all books, recent books, or details of a specific book by id.
//get all books
router.get("/all-books", async (req, res) => {
    try {
        const books = await Book.find().sort({ createdAt: -1 });
        return res.json({status: "Success", data: books});
    } catch (error) {
        res.status(500).json({message: "An error occurred!"});
    }
});

//get recently added books upto limit 4
router.get("/recent-books", async (req, res) => {
    try {
        const books = await Book.find().sort({ createdAt: -1 }).limit(4);
        return res.json({status: "Success", data: books});
    } catch (error) {
        res.status(500).json({message: "An error occurred!"});
    }
});

//get book by id
router.get("/book-by-id/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const book = await Book.findById(id);
        return res.json({status: "Success", data: book});
    } catch (error) {
        res.status(500).json({message: "An error occurred!"});
    }
});
module.exports = router;