const path=require('path')
const express=require('express')
const QRCode=require('qrcode')

const app=express()

app.use(express.json())

app.use(express.static(path.join(__dirname, 'public')))

app.get('/', (req, res)=>{
    res.send('Использовать POST /qr с JSON: { "text": "...", "size": 300 }')
})

app.post('/qr', (req, res)=>{
    const { text, size }=req.body

    if (!text){
        return res.status(400).json({ error: 'Поле "text" обязательно' });
    }

    const options={
        type: 'png',
        width: size && typeof size==='number' && size>0 ? size : 300,
    }

    QRCode.toBuffer(text, options, (err, buffer) => {
        if (err){
            console.error(err)
            return res.status(500).send('Ошибка генерации QR‑кода')
        }

        res.setHeader('Content-Type', 'image/png')
        res.send(buffer)
    })
})

app.listen(3333, ()=>{
    console.log('Application listening on port 3333!')
})