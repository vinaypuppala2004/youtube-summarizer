const express = require("express");
const videoRouter = require("./routes/video");
const authRouter = require("./routes/auth");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173', // or wherever your frontend runs
    methods: ['GET', 'POST']
}));
 

app.use("/user", authRouter)
app.use("/video", videoRouter);


async function main() {
    await app.listen(3000);
    console.log("listening on port 3000");
}

main();