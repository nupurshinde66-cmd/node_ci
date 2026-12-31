const express = require('express');
const app = express();

app.get("/login", (req, res) => {
    res.send("Login feature added by Developer");
});

app.listen(3000, "0.0.0.0", () => {
    console.log("server started");
});