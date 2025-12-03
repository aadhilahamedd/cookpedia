require ('dotenv').config()
const express=require('express')
const cors=require('cors')
require ('./db/dbConnection')
const router=require('./Routes/router')


const cookipediaServer=express()
cookipediaServer.use(cors())
cookipediaServer.use(express.json())
cookipediaServer.use(router)


const PORT=process.env.PORT ||3000
cookipediaServer.listen(PORT,()=>{
    console.log(`cookipediaServer running at PORT=${PORT} and waiting for client request`);
    
})
cookipediaServer.get('/',(req,res)=>{
    res.status(200).send(`<h1>cookipediaServer running at PORT=${PORT} and waiting for client request</h1>`)
})
