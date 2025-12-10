
const express = require("express")


const router = express.Router()



router.get("/", async (req, res) => {


    try {


        res.status(200).json(

            [

                {
                    "id": 1,
                    "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
                    "price": 109.95,
                    "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
                    "category": "men's clothing",
                    "image": "https://th.bing.com/th/id/OIP.v7GHZ-7hgI7cbOSKXF7tuQHaJx?w=208&h=275&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
                    "rating": {
                        "rate": 3.9,
                        "count": 120
                    }
                },
                {
                    "id": 2,
                    "title": "Mens Casual Premium Slim Fit T-Shirts ",
                    "price": 22.3,
                    "description": "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.",
                    "category": "men's clothing",
                    "image": "https://th.bing.com/th/id/OIP.q89wglvOKaLzlNh59p0u0AHaJe?w=208&h=267&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
                    "rating": {
                        "rate": 4.1,
                        "count": 259
                    }
                }
            ]
        )
    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }

})


module.exports = router;