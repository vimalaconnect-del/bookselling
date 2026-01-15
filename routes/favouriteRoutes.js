const router = require("express").Router();
const User = require("../models/user");
const { authenticateToken } = require("./userAuth");

// //add book to favourites
// router.put("/add-to-favourites", authenticateToken, async (req, res) => {
//   try {
//     const { bookid, id } = req.headers; // bookid & user id

//     const userData = await User.findById(id);
//     if (!userData) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     // Check if book already exists in favourites
//     const isBookInFavourites = userData.favourites.includes(bookid);

//     if (isBookInFavourites) {
//       return res.status(200).json({
//         status: "Success",
//         message: "Book is already in favourites",
//       });
//     }

//     // Push book to favourites
//     await User.findByIdAndUpdate(id, {
//       $push: { favourites: bookid },
//     });

//     return res.status(200).json({
//       status: "Success",
//       message: "Book added to favourites",
//     });

//   } catch (error) {
//     console.log(error);
//     return res.status(500).json({
//       message: "Internal Server Error",
//     });
//   }
// });
//----------------Their version----------------
// add book to favourites
router.put("/add-to-favourites", authenticateToken, async (req, res) => {
  try {
    const { bookid, id } = req.headers;

    const userData = await User.findById(id);
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    const isBookInFavourites = userData.favourites
      ? userData.favourites.includes(bookid)
      : false;

    if (isBookInFavourites) {
      return res.status(200).json({
        status: "Success",
        message: "Book is already in favourites",
      });
    }

    await User.findByIdAndUpdate(id, {
      $push: { favourites: bookid },
    });

    return res.status(200).json({
      status: "Success",
      message: "Book added to favourites",
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
});

// // delete book to favourites
// router.delete("/delete-from-favourites", authenticateToken, async (req, res) => {
//   try {
//     const { bookid, id } = req.headers;

//     const userData = await User.findById(id);
//     if (!userData) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     const isBookInFavourites = userData.favourites.includes(bookid);
//     if (isBookInFavourites) {
//       await User.findByIdAndUpdate(id, {
//       $pull: { favourites: bookid },
//     });
//     }

//     return res.status(200).json({
//       status: "Success",
//       message: "Book removed from favourites",
//     });

//   } catch (error) {
//     console.log(error);
//     return res.status(500).json({
//       message: "Internal Server Error",
//     });
//   }
// });
//----------------Their version----------------
// delete book from favourites
router.delete("/delete-from-favourites", authenticateToken, async (req, res) => {
  try {
    const { bookid, id } = req.headers;

    const userData = await User.findById(id);
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    const isBookInFavourites = userData.favourites
      ? userData.favourites.includes(bookid)
      : false;

    if (isBookInFavourites) {
      await User.findByIdAndUpdate(id, {
        $pull: { favourites: bookid },
      });
    }

    return res.status(200).json({
      status: "Success",
      message: "Book removed from favourites",
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
});

// //get favourite books of a particular user
// router.get("/get-favourites-books", authenticateToken, async (req, res) => {
//   try {
//     const { id } = req.headers;
//     const userData = await User.findById(id).populate("favourites");
//     if (!userData) {
//       return res.status(404).json({ message: "User not found" });
//     }
//     const favouriteBooks = userData.favourites;
//     return res.status(200).json({
//       status: "Success",
//       message: "Favourite books retrieved successfully",
//       data: favouriteBooks,
//     });
//   } catch (error) {
//     console.log(error);
//     return res.status(500).json({message: "An error occured!"});
//   }
// })
//----------------Their version----------------
// Get favourite books of a particular user
router.get("/get-favourites-books", authenticateToken, async (req, res) => {
  try {
    const { id } = req.headers;

    const userData = await User.findById(id).populate("favourites");

    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    const favouriteBooks = Array.isArray(userData.favourites)
      ? userData.favourites.reverse()
      : [];

    return res.status(200).json({
      status: "Success",
      message: "Favourite books retrieved successfully",
      data: favouriteBooks,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "An error occurred!",
    });
  }
});


module.exports = router;