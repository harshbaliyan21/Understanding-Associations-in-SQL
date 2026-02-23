const Student = require('../models/student');
const IdentityCard = require('../models/identitycard');
// ADD student
exports.addstudent = async (req, res) => {
    try {
        const { name, email } = req.body;

        const student = await Student.create({ name, email });

        res.status(201).json({
            success: true,
            student: student
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};

exports.addingvalue = async (req, res) => {
    try {
        const student = await Student.create(req.body.student);

        const identityCard = await IdentityCard.create({
            ...req.body.IdentityCard,
            studentId: student.id
        });

        res.status(201).json({
            success: true,
            student,
            identityCard
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};







