import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()

const app = express()
const port = process.env.PORT ?? 0
app.use(express.json())
mongoose.connect("mongodb://localhost:27017/youtubeNew").then(() => console.log('Production_Level connected')).catch((i)=>console.log('errr' ,i))
//Make The Admin roles

app.listen(port,()=>{
    console.log('server is running at port '+port)
}
)
