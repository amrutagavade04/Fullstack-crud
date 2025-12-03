const express = require('express')
const app = express()
const mysql = require('mysql2')
const cors = require('cors')

require('dotenv').config()

app.use(cors())
app.use(express.json())

const port = process.env.port || 5000

const db = mysql.createConnection({
    user: 'root',
    host: 'localhost',
    password: 'root',
    database: 'uncles1'
})

db.connect((err) => {
    if (err) {
        console.log('connection problem')
        return
    }
    console.log('connected successful')
})

app.get('/', (req, res) => {
    db.query(`select * from uncle_infos`, (err, result) => {
        if (err) { return res.status(400).json({ message: err }) }
        res.status(201).json(result)
    })
})

app.post('/', (req, res) => {
    const { name, age } = req.body
    db.query(`insert into uncle_infos (name, age) values('${name}', ${age})`, (err, result) => {
        if (err) { return res.status(400).json({ message: err }) }
        res.status(201).json({ message: 'added' })
    })
})

app.put('/:id',(req, res)=>{
    const {name, age} = req.body
    const {id} = req.params
    db.query(`update uncle_infos set name = '${name}', age= ${age} where id=${id}`,(err, result)=>{
        if(err) {return res.status(400).json({message:err})}
          res.status(200).json({message:"updated succesful"})
    })
})

app.delete('/:id',(req, res)=>{
    const {id} = req.params
db.query(`delete from uncle_infos where id = ${id}`,(err, result)=>{
    if(err){return res.status(400).json({message:err})}
    res.status(200).json({message:"deleted succesfuly"})
})
})

app.listen(port, () => {
    console.log(`we are running at ${port}`)
})