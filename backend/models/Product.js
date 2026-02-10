const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema(
{
  _id: {
    type: String, // P001
    required: true
  },
  productName: {
    type: String,
    required: true
  },
  categoryId: {
    type: String,
    required: true
  },
  unitPrice: {
    type: Number,
    required: true
  },
  unit: {
    type: String,
    enum: ['kg', 'pcs', 'box'],
    required: true
  },
  stockQty: {
    type: Number,
    default: 0
  },
  supplierId: {
    type: String
  },
  barcode: {
    type: String,
    unique: true
  },
  image: {
    type: String
  }
},
{
  timestamps: true // createdAt & updatedAt auto
});

module.exports = mongoose.model('Product', ProductSchema);
