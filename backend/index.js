require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const {HoldingsModel} = require('./model/HoldingsModel');
const {PositionsModel} = require('./model/PositionsModel');
const {OrdersModel} = require('./model/OrdersModel');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;
mongoose.connect(uri).then(()=> console.log('database connected')).catch((e)=>console.log(e));




app.get('/allholdings',async(req,res)=>{
    const holding = await HoldingsModel.find();
    res.json(holding);
});

app.get('/allpositions',async(req,res)=>{
    const position = await PositionsModel.find();
    res.json(position);
});

app.post('/newOrder',async(req,res)=>{
    let newOrder = new OrdersModel({
        name : req.body.name,
        qty : req.body.qty,
        price : req.body.price,
        mode : req.body.mode,
    });

     if (req.body.mode === 'BUY') {
            let existingHolding = await HoldingsModel.findOne({
                name: req.body.name,
                price: req.body.price   // sirf same stock aur same price check karna hai
            });
             if (existingHolding) {
                // agar same stock + same price pehli se hai to qty badha do
                existingHolding.qty += parseInt(req.body.qty);
                await existingHolding.save();
            } else {
                // warna nayi entry create karo
                let newHolding = new HoldingsModel({
                    name: req.body.name,
                    qty: req.body.qty,
                    avg: req.body.price,  // avg ko ab price set kar dete hain
                    price: req.body.price,
                    net: 0,
                    day: 0,
                    isLoss: false
                });
                await newHolding.save();
            }
        }

    newOrder.save();
    res.send('order saved');
});

app.listen(PORT,()=>{
    console.log('connection successfull');
});