const express = require("express");

const router = express.Router();

const {

    createMovie,
    getMovies,
    getSingleMovie,
    updateMovie,
    deleteMovie

} = require("../controllers/movieController");



// CREATE
router.post("/", createMovie);



// READ ALL
router.get("/", getMovies);



// READ SINGLE
router.get("/:id", getSingleMovie);



// UPDATE
router.put("/:id", updateMovie);



// DELETE
router.delete("/:id", deleteMovie);



module.exports = router;