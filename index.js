const express = require("express");
const app = express();
const ExpressError = require("./ExpressError");

const port = 8080;

const checktoken=(req,res,next)=>{
  let{token}=req.query;
  if(token==="giveaccess"){
    next();
  }
  throw new ExpressError(401,"Access Denied");
}

app.get("/", (req, res) => {
  res.send("Welcome to the Home Page!");
});

// About route
app.get("/about",checktoken ,(req, res) => {
  res.send("This is the About Page.");
});

// Products route
app.get("/products", (req, res) => {
  res.send("List of all products.");
});

app.get("/err",(req,res)=>{
  abcd=abcd;
});

 app.use((err,req,res,next)=>{
    console.log("-----err------");
    const { status = 500, message = "Something went wrong!" } = err;
    //console.log(err);
    res.status(status).send(message);
 })

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
