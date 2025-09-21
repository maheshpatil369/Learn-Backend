const express = require("express");
const app = express ();
app.use(express.json());

const FoodMenu = [
    { id: 1, name: "Pizza", veg: true, price: 10 },
    { id: 2, name: "Burger", veg: false, price: 5 },
    { id: 3, name: "Pasta", veg: true, price: 8 },
    { id: 4, name: "Salad", veg: true, price: 6 },
    { id: 5, name: "Fries", veg: true, price: 4 },
    { id: 6, name: "Sushi", veg: false, price: 12 },
    { id: 7, name: "Tacos", veg: false, price: 9 },
    { id: 8, name: "Sandwich", veg: true, price: 7 },
    { id: 9, name: "Ice Cream", veg: true, price: 3 },
    { id: 10, name: "Steak", veg: false, price: 15 },
    { id: 11, name: "Chili", veg: false, price: 11 },
    { id: 12, name: "Quiche", veg: true, price: 10 },
    { id: 13, name: "Curry", veg: true, price: 9 },
    { id: 14, name: "Dumplings", veg: false, price: 8 },
    { id: 15, name: "Pancakes", veg: true, price: 7 },
    { id: 16, name: "Waffles", veg: true, price: 6 }
];

const AddToCart = [];

app.get("/food", (req, res) => {
    res.send    (FoodMenu);
})

app.post("/admin", (req, res) => {
    const token = "ABCDEF"
    const Access = token === "ABCDEF" ?1:0;

    if(Access) {
        FoodMenu.push(req.body);
        res.send("Item Added Successfully");
    }
    else{
        res.send("Item Can't be added");
    }
})














app.listen(8000, () =>{
    console.log("✅ Listening on port 8000");
})