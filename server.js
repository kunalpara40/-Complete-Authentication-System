import app from "./src/app.js"
import connectdb from "./src/config/database.js";


connectdb()
app.listen(3000,()=>{
    console.log("serving is runing on port 3000");
    
})



