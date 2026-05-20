const express = require("express");
const connectDb = require("./db/database.js");
const cors = require("cors");
const app = express();


const auth = require('./middlewares/authMiddleware.js')

require("dotenv").config();

const authRoutes = require("./routes/authRoutes.js");
const userRoutes = require("./routes/userRoutes.js");

//middlewares
app.use(cors());
app.use(express.json());

//Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", auth, userRoutes);

//healthcheck
app.get("/", (req, res) => {
    res.send("Apis are working");
})

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`server is listening on port: ${port}`);
});

connectDb();