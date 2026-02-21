const mongoose = require('mongoose');


function connectToDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("DB connected Successfully")
    })
    .catch(err=>{
        console.log("Error in DB connection ", err)
        process.exit(1)
    })
}


module.exports = connectToDB;