const mongoose=require('mongoose')

const connection_string=process.env.ConnectionString

mongoose.connect(connection_string).then(res=>{
    console.log("mongoDb connected to cookpediaServer");
    
}).catch(err=>{
    console.log("connection failed");
    console.log(err);
    
})