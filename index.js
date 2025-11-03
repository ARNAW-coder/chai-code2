const express = require('express');
require('dotenv').config()
const app = express();
const port = 3000;

app.get("/",(req,res)=>{
  res.send("welcome to the homepage")
})

app.get("/about",(req,res)=>{
  res.send("created by arnaw tripathi")
})

app.get("/login",(req,res)=>{
  res.send("welcome to the login page")
})

app.listen(process.env.PORT , () => {
  console.log(`Server is running at http://localhost:${port}`);
});