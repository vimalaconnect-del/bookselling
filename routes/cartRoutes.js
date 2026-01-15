// const router = require("express").Router();
// const User = require("../models/user");
// const { authenticateToken } = require("./userAuth");

// // Add book to cart
// router.put("/add-to-cart", authenticateToken, async (req, res) => {
//   try {
//     const { bookid, id } = req.headers; // bookid & user id

//     const userData = await User.findById(id);

//     if (!userData) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     // Check if book already exists in cart
//     const isBookInCart = userData.cart.includes(bookid);

//     if (isBookInCart) {
//       return res.status(200).json({
//         status: "Success",
//         message: "Book is already in cart",
//       });
//     }

//     // Push book to cart
//     await User.findByIdAndUpdate(id, {
//       $push: { cart: bookid },
//     });

//     return res.status(200).json({
//       status: "Success",
//       message: "Book added to cart",
//     });

//   } catch (error) {
//     console.log(error);
//     return res.status(500).json({
//       message: "An error occurred",
//     });
//   }
// });

// // Remove book from cart
// router.put(
//   "/remove-from-cart/:bookid",
//   authenticateToken,
//   async (req, res) => {
//     try {
//       const { bookid } = req.params;   // book id
//       const { id } = req.headers;      // user id

//       await User.findByIdAndUpdate(id, {
//         $pull: { cart: bookid },
//       });

//       return res.status(200).json({
//         status: "Success",
//         message: "Book removed from cart",
//       });

//     } catch (error) {
//       console.log(error);
//       return res.status(500).json({
//         message: "An error occurred",
//       });
//     }
//   }
// );


// // Get cart of a particular user
// router.get("/get-user-cart", authenticateToken, async (req, res) => {
//   try {
//     const { id } = req.headers; // user id

//     const userData = await User.findById(id).populate("cart");
//     if (!userData) {
//       return res.status(404).json({ message: "User not found" });
//     }
//     //const cart = userData.cart.reverse();
//     const cartItems = [...user.cart].reverse();

//     return res.status(200).json({
//       status: "Success",
//       data: userData.cart.reverse(),
//     });

//   } catch (error) {
//     console.log(error);
//     return res.status(500).json({
//       message: "An error occurred",
//     });
//   }
// });

// module.exports = router;

//---------Their version----------
const router = require("express").Router();
const User = require("../models/user");
const { authenticateToken } = require("./userAuth");

// Add book to cart
router.put("/add-to-cart", authenticateToken, async (req, res) => {
  try {
    const { bookid, id } = req.headers; // bookid & user id

    const userData = await User.findById(id);

    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if book already exists in cart
    const isBookInCart = userData.cart.includes(bookid);

    if (isBookInCart) {
      return res.status(200).json({
        status: "Success",
        message: "Book is already in cart",
      });
    }

    // Push book to cart
    await User.findByIdAndUpdate(id, {
      $push: { cart: bookid },
    });

    return res.status(200).json({
      status: "Success",
      message: "Book added to cart",
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "An error occurred",
    });
  }
});

// Remove book from cart
router.put(
  "/remove-from-cart/:bookid",
  authenticateToken,
  async (req, res) => {
    try {
      const { bookid } = req.params;   // book id
      const { id } = req.headers;      // user id

      await User.findByIdAndUpdate(id, {
        $pull: { cart: bookid },
      });

      return res.status(200).json({
        status: "Success",
        message: "Book removed from cart",
      });

    } catch (error) {
      console.log(error);
      return res.status(500).json({
        message: "An error occurred",
      });
    }
  }
);

// Get cart of a particular user
router.get("/get-user-cart", authenticateToken, async (req, res) => {
  try {
    const { id } = req.headers; // user id

    const userData = await User.findById(id).populate("cart");
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    // ✅ FIX 1: user -> userData (user was undefined)
    // ✅ FIX 2: safe reverse without mutating original array
    const cartItems = userData.cart
      ? [...userData.cart].reverse()
      : [];

    return res.status(200).json({
      status: "Success",
      // ✅ FIX 3: return cartItems instead of reversing again
      data: cartItems,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "An error occurred",
    });
  }
});

module.exports = router;



// const router = require("express").Router();
// const User = require("../models/user");
// const { authenticateToken } = require("../routes/userAuth");

// // put book to cart
// router.put("/add-to-cart", authenticateToken, async (req, res) => {
//   try {
//     const { bookid, id } = req.headers; // user id

//     await User.findByIdAndUpdate(id, {
//       $addToSet: { cart: bookid }   // 👈 FIXED (no duplicates, no race issue)
//     });

//     return res.status(200).json({
//       status: "Success",
//       message: "Book added to cart successfully"
//     });

//   } catch (error) {
//     res.status(500).json({ message: "Internal Server Error" });
//   }
// });

// module.exports = router;

