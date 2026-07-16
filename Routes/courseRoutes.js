const express = require('express');
const router = express.Router();
const authMiddleware = requiire('../middleware/authMiddleware');
const Course = require('../Models/Course');

router.post('/course', authMiddleware, async (req,res)=> {
    try{
        const course = new Course({...req.body, createdBy: req.user.id});
        await course.save();
        res.status(201).json(course);
    }catch(error){
        res.status(500).json({
            message: error.message});
    }
});

router.get('/course', authMiddleware, async (req,res) => {
    const courses = await Course.find();
    res.json(courses);
})

module.exports = router;