const Movie = require("../models/Movie");


// CREATE MOVIE
const createMovie = async (req, res) => {

    try {

        const movie = await Movie.create(req.body);

        res.status(201).json({
            success: true,
            message: "Movie Created",
            data: movie
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};



// GET ALL MOVIES
const getMovies = async (req, res) => {

    try {

        const movies = await Movie.find();

        res.status(200).json({
            success: true,
            count: movies.length,
            data: movies
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};




// GET SINGLE MOVIE
const getSingleMovie = async (req, res) => {

    try {

        const movie = await Movie.findById(req.params.id);

        if (!movie) {

            return res.status(404).json({
                success: false,
                message: "Movie Not Found"
            });

        }

        res.status(200).json({
            success: true,
            data: movie
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};




// UPDATE MOVIE
const updateMovie = async (req, res) => {

    try {

        const updatedMovie = await Movie.findByIdAndUpdate(

            req.params.id,
            req.body,

            {
                new: true,
                runValidators: true
            }

        );

        if (!updatedMovie) {

            return res.status(404).json({
                success: false,
                message: "Movie Not Found"
            });

        }

        res.status(200).json({
            success: true,
            message: "Movie Updated",
            data: updatedMovie
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};




// DELETE MOVIE
const deleteMovie = async (req, res) => {

    try {

        const deletedMovie = await Movie.findByIdAndDelete(req.params.id);

        if (!deletedMovie) {

            return res.status(404).json({
                success: false,
                message: "Movie Not Found"
            });

        }

        res.status(200).json({
            success: true,
            message: "Movie Deleted"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};



module.exports = {

    createMovie,
    getMovies,
    getSingleMovie,
    updateMovie,
    deleteMovie

};