const express = require("express");
const app = express();
app.use(express.json());
const notes = [];

app.post("/notes", (req, res) => {
  notes.push(req.body);

  res.status(201).json({message: "Note created successfully"});
});
app.delete("/notes/:index",(req,res)=>{
    const index = req.params.index;
    delete notes[index];
    res.status(200).json
    
    
    ({message:"Note deleted"});
    
})



app.patch("/notes/:index/:index",(req,res)=>{
    const index = req.params.index;
    const des= req.body.des;
    notes [index].des = des;
    
    res.status(200).json
    
    
    ({message:"Note deleted"});
    
})
module.exports = app;
    /// restful api http method, set of rules (inside that rule we have restful api http method)
    // hit a server with a get request, post request, put request, delete request, patch request
    // get request - to fetch data from the server
    // post request - to create a new resource on the server
    // put request - to update an existing resource on the server
    // delete request - to delete a resource from the server
    // patch request - to update a part of an existing resource on the server

    // din)yrouting clo name, single rout to handel mutipul user 
// for creation we use post 
//midelware express .json, form where servercan read date , midelware come b/w clint and server , read data 
    //arr use port is same , disadv, space is temp , 
    //node making appli 
    //patch = update privis node