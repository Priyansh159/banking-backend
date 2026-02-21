// server start here

require("dotenv").config()
const app = require('./src/app')
const connectToDB = require("./src/config/db")
//why require not import/export ?
// require is old but used many of the functionality using require so we use require only even if it is old
// there is not that much diff b/w them
const PORT = 8080;

connectToDB();
app.listen(3000,()=>{
    console.log("Server is running on port", 3000)
})