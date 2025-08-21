const mongoose = require('mongoose');

const PositionsSchema = new mongoose.Schema({
  product: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  qty: {
    type: Number,
    required: true
  },
  avg: {
    type: Number,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  net: {
    type: String,   // "+0.58%" ko string hi rakhenge
    required: true
  },
  day: {
    type: String,   // "-1.24%" bhi string
    required: true
  },
  isLoss: {
    type: Boolean,
    required: true
  }
});

module.exports = PositionsSchema;
