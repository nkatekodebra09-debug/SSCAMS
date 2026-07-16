const expres = require('express');
const router = express.Router();
const authMiddleware = require('../Middleware/authmiddleware');
const Assignment = require('../Models/Assignment');

router.post('/assignment', authMiddleware, async (req, res) =>{
    try{
        const assignment = new Assignment(req.body);
        await assignment.save();
        res.status(201).json(assignment);
    } catch(error){
        res.status(500).json({
            message: error.message});
    }
})

router.get('/assignment', authMiddleware, async (req, res) =>{
    const assignments = await Assignment.find();
    res.json(assignments);
})

module.exports = router;