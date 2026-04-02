const express=require('express')
const {authMiddleware}=require('./middleware')
const jwt=require('jsonwebtoken')
const {userModel,todoModel}=require('./models')
const app=express()
 const secret="12345"

app.use(express.json())
app.post("/signup",async (req,res)=>{
  const username=req.body.username;
  const password=req.body.password;

  const existingUser=await userModel.findOne({
    username:username
  });
  if(existingUser){
    res.status(403).json({
      message:"User with this username already exists"
    })
    return 
  }
  else{
    const newUser=await userModel.create({
      username:username,
      password:password
    })
    res.json(
      {
        id:newUser._id
      }
    )
  }

  


})

app.post("/signin",async (req,res)=>{
  const username=req.body.username;
  const password=req.body.password;
  const userExists=await userModel.findOne({
    username:username,
    password:password
  })
  if(!userExists){
    res.status(403).json({
      message:"username not exists"
    })
  }
  const token=jwt.sign({userId:userExists.id},secret)
  res.json({
    token
  })

})

app.post("/todo",authMiddleware,async (req,res)=>{
  const userId=req.userId
  const title=req.body.title
  const description=req.body.description
  const todo=await todoModel.create({
    title:title,
    description:description,
    userId:userId
  })
  res.json({
    message:"added successfully"
  })

})

app.get("/todos",authMiddleware,async (req,res)=>{
  const userId=req.userId
  const data=await todoModel.find({
    userId:userId
  })

  res.json({
    data
  })
})

app.listen(3000)