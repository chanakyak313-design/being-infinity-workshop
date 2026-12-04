const express = require('express');
const app=express();
const port=process.env.PORT || 5000;
app.use(express.json());
app.use(express.static("frontend"));

var users=[
    {
        "id":1,
        "name":"John doe",
        "gender":"Male",
        "image":"john.png"
    },
    {
        "id":2,
        "name":"Jane doe",
        "gender":"Female",
        "image":"jane.png"
    }
]

var nextId=3;

function findIndex(id){
    for(var i=0;i<users.length;i++)
    {
        if(users[i].id===id)
        {
            return i;
        }
    }
    return -1;
}

app.get("/api/users:id",function(req,res){
    var id=Number(req.params.id)
    var index=findIndex(id);
    if(index===-1)
    {
        return res.status(404).json({
            "message":"User not found with id:"+id
        });
    }
    return res.json(users[index]);
})
app.get("/api/users",function(req,res){
    return res.status(200).json(users);
})
app.post("/api/users",function(req,res){
    if(!req.body.name || !req.body.gender) {
        return res.status(400).json({
            "message":"Name and Gender are required"
        });
    }
    var user={
        "id":nextId++,
        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image,
    };
    users.push(user);
    return res.status(201).json({"message":"User created successfully","user" : user});
});

app.listen(port, function(){
    console.log("Server is running on http://localhost:"+port);
})