import express from "express";

const PORT = 8080;
const app = express();

app.get('/', function(req, res) {
    res.send(`
        <div>hello</div>    
    `)
})

app.listen(PORT, function() {
    console.log(`Server start: http:://localhost:${PORT}`)
})