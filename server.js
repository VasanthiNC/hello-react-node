const express = require('express');
const path = require('path');

const app = express();

app.get("/api/hello", (req, res) => {
    res.json({ message: "Hello from Node backend!" });
});

app.use(express.static(path.join(__dirname, "client", "dist")));

app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, "client", "dist", "index.html"));
});


//Azure port
const port = process.env.PORT || 3000;
app.listen(port, () => 
console.log(`Server running on port ${port}`)
);