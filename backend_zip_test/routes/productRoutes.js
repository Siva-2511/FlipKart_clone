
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
                },
                    {
                      "id": 3,
                      "title": "Smartphone",
                      "price": 15000,
                      "description": "A sleek smartphone with powerful performance, long battery life, and vibrant display.",
                      "category": "Electronics",
                      "image": "https://th.bing.com/th/id/OIP.0C-VuO-_LddSx1yyVg1_fAHaHa?w=189&h=189&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
                      "rating": { "rate": 4.2, "count": 210 }
                    },
                    {
                      "id": 4,
                      "title": "Laptop",
                      "price": 55000,
                      "description": "A high-performance laptop designed for productivity, gaming, and creative work.",
                      "category": "Electronics",
                      "image": "https://th.bing.com/th/id/OIP.oPlkXLplxzCk0xBi2G31VwHaEK?w=297&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
                      "rating": { "rate": 4.5, "count": 150 }
                    },
                    {
                      "id": 5,
                      "title": "Casual T-Shirt",
                      "price": 499,
                      "description": "A comfortable cotton T-shirt perfect for everyday wear with a stylish fit.",
                      "category": "Fashion",
                      "image": "https://th.bing.com/th/id/OIP.QR8f_jvFFezdEdDZ_Nf8RAHaHa?w=208&h=208&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
                      "rating": { "rate": 4.0, "count": 320 }
                    },
                    {
                      "id": 6,
                      "title": "Jeans",
                      "price": 1299,
                      "description": "Durable denim jeans with a modern cut, perfect for casual and semi-formal occasions.",
                      "category": "Fashion",
                      "image": "https://th.bing.com/th/id/OIP.bpG5_Wz2GML5O9ebcDW44wHaJ4?w=208&h=277&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
                      "rating": { "rate": 4.3, "count": 180 }
                    },
                    {
                      "id": 7,
                      "title": "Coffee Maker",
                      "price": 2999,
                      "description": "Brew rich and aromatic coffee at home with this easy-to-use coffee maker.",
                      "category": "Home",
                      "image": "https://th.bing.com/th/id/OIP.6yFglW2p0YfJPH3ZiZjzYQHaHa?w=207&h=207&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
                      "rating": { "rate": 4.1, "count": 95 }
                    },
                    {
                      "id": 8,
                      "title": "Chair",
                      "price": 1999,
                      "description": "A sturdy and comfortable chair designed to complement your home or office setup.",
                      "category": "Home",
                      "image": "https://th.bing.com/th/id/OIP.RJbxOn9QKIXS-dgZO1-gfQHaHa?w=192&h=192&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
                      "rating": { "rate": 4.0, "count": 140 }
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