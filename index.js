const express = require("express");
const app = express();
require("dotenv").config();
require("./conn/connection");
const user = require("./routes/userRoutes");
const book = require("./routes/bookRoutes");
const favourite = require("./routes/favouriteRoutes");
const cart = require("./routes/cartRoutes");
const order = require("./routes/orderRoutes");

app.use(express.json());

//routes
app.use("/api/v1", user);
app.use("/api/v1", book);
app.use("/api/v1", cart);
app.use("/api/v1", favourite);
app.use("/api/v1", order);
//creAting a port
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
})