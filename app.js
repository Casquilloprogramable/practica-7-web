
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const Producto = require('./models/Producto')

const app = express()
app.use(express.json())

// GET - Listar productos
app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener productos' })
    }
})

// GET - Obtener producto por ID
app.get('/productos/:id', async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json(producto)
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})

// POST - Crear producto
app.post('/productos', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        if (!nombre || !descripcion || precio === undefined) {
            return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' })
        }

        const producto = await Producto.create({
            nombre,
            descripcion,
            precio
        })

        res.status(201).json(producto)
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al crear producto' })
    }
})

// PUT - Actualizar producto
app.put('/productos/:id', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        if (!nombre || !descripcion || precio === undefined) {
            return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' })
        }

        const producto = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio },
            { new: true, runValidators: true }
        )

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json(producto)
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al actualizar producto' })
    }
})

// DELETE - Eliminar producto
app.delete('/productos/:id', async (req, res) => {
    try {
        const producto = await Producto.findByIdAndDelete(req.params.id)

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json({
            mensaje: 'Producto eliminado',
            producto
        })
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})

// Conectar MongoDB e iniciar servidor
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conectado a MongoDB')

        app.listen(process.env.PORT || 3000, () => {
            console.log('Servidor corriendo en http://localhost:3000')
        })
    })
    .catch(error => {
        console.log('Error al conectar con MongoDB:', error.message)
    })
