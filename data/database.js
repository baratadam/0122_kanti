import Database from "better-sqlite3";

const db = new Database("./data/database.sqlite");

db.prepare("CREATE TABLE IF NOT EXISTS fours (id INTEGER PRIMARY KEY AUTOINCREMENT, four TEXT)").run();

export const getAll = () => db.prepare("SELECT * FROM fours").all();

export const getById = (id) => db.prepare("SELECT * FROM fours WHERE id = ?").get(id);

export const getByFour = (four) => db.prepare("SELECT * FROM fours WHERE four = ?").get(four);

export const save = (four) => db.prepare("INSERT INTO fours (four) VALUES (?)").run(four);