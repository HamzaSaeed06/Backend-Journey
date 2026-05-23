const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./config/db");


// CONFIG
dotenv.config();


// DATABASE CONNECTION
connectDB();


// EXPRESS APP
const app = express();


// MIDDLEWARE
app.use(express.json());


// ROUTES
const movieRoutes = require("./routes/movieRoutes");

app.use("/api/movies", movieRoutes);



// HOME ROUTE
app.get("/", (req, res) => {

    res.send("Movie API Running");

});



// SERVER
app.listen(process.env.PORT, () => {

    console.log(`Server Running On Port ${process.env.PORT}`);

});