import express from "express";
import cors from "cors";
import * as db from "./data/database.js";

const PORT = 4444;
const app = express();

app.use(express.json());
app.use(express.static("public"));
app.use(cors());


app.get("/fours", (req, res) => {
    const fours = db.getAll();
    res.status(200).json(fours);
});

app.get("/fours/:id", (req, res) => {
    const id = +req.params.id;
    const four = db.getById(id);

    if (!four) {
        return res.status(404).json({ message: "Four not found" });
    }

    res.status(200).json(four);
});

app.post("/fours", (req, res) => {
    const { four } = req.body;
    const fourRegex = /^\[\d+,\d+,\d+,\d+\]$/;

    if (!four) {
        return res.status(400).json({ message: "Missing data" });
    }

    if (!fourRegex.test(four)) {
        return res.status(400).json({ message: "Invalid data format" });
    }

    if (db.getByFour(four)) {
        return res.status(400).json({ message: "Four already exists" });
    }

    db.save(four);
    res.status(201).json({ message: "Created successfully" });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
