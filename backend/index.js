const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


//mysql connection
const db = mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "",
      database: "myapp",
});


db.connect(err => {
    if(err){
      console.log("MySQL connection error", err);
    }else{
      console.log("MySQL connected");
    }
})

//set all users
app.get("/users", (req, res) => {
     db.query("SELECT * FROM users", (err, result) => {
        if(err) return res.json({error: err});
        res.json(result);
     });
});

//insert user
app.post("/users", (req,res) => {
    const {name, email} = req.body;
    db.query("INSERT INTO users(name,email) VALUES(?,?)", [name,email], (err, result) => {
    if (err) return res.json({error: err});
    res.json({message: "User added successfully!"});
    });
});

app.listen(5000, () => {
    console.log("server running on port 5000");
});