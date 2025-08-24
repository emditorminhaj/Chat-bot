// Minimal Express mock. Run: node server.js
const express = require('express');
const bodyParser = require('body-parser');
const app = express(); app.use(bodyParser.json());


// Simple product catalog
const products = [
{sku:'HP100',title:'AeroBeat Headphones (Comfort)',price:'$79',tags:['headphones','audio']},
{sku:'HP200',title:'BassMax Pro Headphones',price:'$129',tags:['headphones','audio','pro']},
{sku:'CAM1',title:'ZoomCam 4K Action Cam',price:'$199',tags:['camera','action']},
{sku:'LAP1',title:'SwiftBook 14 - 8GB / 256GB',price:'$899',tags:['laptop']}
];


function simpleSearch(q){ q = q.toLowerCase(); return products.filter(p=> p.title.toLowerCase().includes(q) || (p.tags||[]).some(t=>q.includes(t))).slice(0,3); }


app.post('/api/chat',(req,res)=>{
const msg = (req.body.message||'').toLowerCase();
let reply = 'Sorry, I did not understand. Can you rephrase?';
let found = [];
if(msg.includes('best') || msg.includes('recommend') || msg.includes('which')){
found = simpleSearch(msg);
if(found.length){ reply = `I found ${found.length} items you might like.`; }
else reply = 'No matching products, try a different keyword.';
} else if(msg.match(/add .* to cart/) || msg.includes('add to cart')){
// noop in mock
reply = 'Added to cart (mock). Open the Cart panel to see it.';
} else if(msg.includes('hello') || msg.includes('hi')){ reply = 'Hello. What are you looking for today?'; }
res.json({reply,products:found});
});


app.post('/api/cart',(req,res)=>{ const {sku,qty}=req.body; res.json({ok:true,sku,qty}); });


app.listen(3000,()=>console.log('Mock API running on http://localhost:3000'));