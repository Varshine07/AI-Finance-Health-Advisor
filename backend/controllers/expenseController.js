const Expense = require("../models/Expense");

// Get all expenses
exports.getExpenses = async (req, res) => {

    const expenses = await Expense.find({
        userId: req.user.id
    });

    res.json(expenses);
};

// Add expense
exports.addExpense = async (req, res) => {

    const expense = await Expense.create({

        userId: req.user.id,

        date: req.body.date,

        amount: req.body.amount,

        category: req.body.category,

        notes: req.body.notes

    });

    res.status(201).json(expense);
};

// Delete Expense
exports.deleteExpense = async (req, res) => {

    try {

        const expense = await Expense.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.json({
            success: true,
            message: "Expense Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Update Expense
exports.updateExpense = async (req, res) => {
    try {

        const expense = await Expense.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.id
            },
            req.body,
            { new: true }
        );

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.json(expense);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};