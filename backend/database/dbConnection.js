import mongoose from "mongoose";


const dbConnection = () =>{
     mongoose.connect(process.env.MONOGO_URL, {
        dbName:"restaurant"
     }).then(()=>{
        console.log("Connect to database successfully")
     }).catch(err=>{
        console.log(`some error accured while connetinf to data base! ${err}`)     
     })
}

export default dbConnection;