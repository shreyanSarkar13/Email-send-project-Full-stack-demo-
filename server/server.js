const express = require('express');
const cors = require("cors");
require("dotenv").config();
const app = express();
app.use(express.json());
app.use(cors());

/*--------AUTH ROUTES----------------*/
const authRoutes = require("./routes/authRoutes");

//----------CONTACT ROUTES---------------//
const contactRoutes = require("./routes/contactRoutes");

const rateLimit = require("express-rate-limit");
const limiter = rateLimit({
    windowMs: 30*60*1000,
    limit: 100,
    message:{
        success: false,
        message: "Too many requests. Try again after sometime"
    }
});

app.use(limiter);

const port = 6980;

let players = [
    {
        id: 1,
        name: 'Nadal',
        slams: 22,
        country: 'Spain'
    },
    {
        id: 2,
        name: 'Federer',
        slams: 20,
        country: 'Switzerland'
    },
    {
        id:3,
        name: 'Djokovic',
        slams: 24,
        country: 'Serbia'
    },
];

app.get('/',(req, res) => {
    res.send("Backend Server is running perfect...");
});

app.get('/test', (req, res) =>{
    res.send("Started Testing Enviorment");
});

app.get('/api/tasks', (req, res) =>{
    res.send(players);
});

app.get('/api/tasks/:id', (req, res) =>{
    const playerId = Number(req.params.id)
    const player_exist = players.find((player) => player.id === playerId);

    if(!player_exist){
        return res.status(404).json("Player not found!!!");
    }
    res.status(404).json({
        player: player_exist
    });
});

app.get('/api/task/', (req, res) =>{
    const status = req.query.status;
    const date = new Date();
    const today = date.toLocaleDateString('en-US',{weekday:'long'});
    const dayOfMonth = date.getDate();
    console.log(today,dayOfMonth);
    if(today === 'Friday' && dayOfMonth === 4){
        return res.status(200).json(status);
    }
    return res.status(404).json("Access Denied");
});

app.get('/api/players/', (req, res) =>{
    const country = req.query.country;
    console.log(country);
    const player_found = players.filter(
        (player) => player.name.toLowerCase().includes(country.toLowerCase())
    );
    return res.status(200).json(player_found);
});

app.use("/api/auth", authRoutes);

//-----------------------------CONTACT API------------------

app.use("/api/contact",contactRoutes);



app.listen(port ,() =>{
    console.log(`Serving Running at port ${port}`);
});

