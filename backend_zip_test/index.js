const express = require("express");
const mongoose = require("mongoose");
const authRoutes = require('./authorization/authentication')
const todoRoutes = require("./routes/todoRoutes");
const productRoutes = require('./routes/productRoutes')
const verityToken = require("./authorization/authMiddleware")
const cors = require('cors')

require('dotenv').config()


const app = express();

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("connected to mongodb"))
    .catch((err) => console.error("error in mongodb connection", err))


// express.json()  ==== which will filter out the data from the req

app.use(express.json())

app.use(cors())

app.set('view engine','ejs');

app.use('/api/auth',authRoutes)

app.use('/api/todo',todoRoutes)

app.use('/api/products', verityToken, productRoutes)


app.get("/", (req, res) => {

    // res.send("hey this is res from backend")

    res.render("index", {aaaaa : "this is message updated",})

})


app.use((req,res) => {
    res.render("404")
})



const LocalPORT = process.env.PORT || 6000

console.log(process.env.PORT,"port")


app.listen(LocalPORT, () => {
    console.log(`backend is running at ${LocalPORT}`)
})

