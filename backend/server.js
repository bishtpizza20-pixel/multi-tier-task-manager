
const express = require("express");
const db = require("./db");

const app = express();

app.use(express.json());

// GET API: All tasks fetch karna
app.get("/api/tasks", async (req, res) => {
    try {
        const [tasks] = await db.execute(
            "SELECT * FROM tasks ORDER BY id DESC"
        );

        res.json(tasks);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Database error" });
    }
});

// POST API: New task add karna
app.post("/api/tasks", async (req, res) => {
    try {
        const { title } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        const [result] = await db.execute(
            "INSERT INTO tasks (title) VALUES (?)",
            [title.trim()]
        );

        res.status(201).json({
            id: result.insertId,
            title: title.trim(),
            message: "Task added successfully"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Database error" });
    }
});

app.listen(3000, "0.0.0.0", () => {
    console.log("Backend running on port 3000");
});
