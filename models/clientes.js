const mongoose = require('mongoose');


const CategoriaSchema = new mongoose.Schema({
  id: Number,
  nivel: String
}, { _id: false });


const ClienteSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  apellido: { type: String, required: true },
  emails: [{ type: String, required: true }],
  direcciones: [{ type: String }],
  categoria: CategoriaSchema
});

module.exports = mongoose.model('Cliente', ClienteSchema);