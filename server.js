const express = require("express");
const app = express();
const PORT = 5000;

const stocks = {
  APPLE: 150.0,
  MICROSOFT: 300.0,
  GOOGLE: 2750.0,
};

function updateStockPrices()
{
    Object.keys(stocks).forEach((stock)=> {
        const change = (Math.random()*2 -1).toFixed(2);
        stocks[stock] = (parseFloat(stocks[stock]) + parseFloat(change)).toFixed(2);
    })
}

app.get("/stocks", (req, res)=> {
    res.setHeader("content-type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    const intervalid = setInterval(()=> {
        updateStockPrices() ;
        const data = JSON.stringify(stocks);
        res.write(`data : ${data}\n\n`);
    },1000)


    req.on('close', ()=> {
        clearInterval(intervalid);
        res.end();
    })
})

app.listen(PORT, ()=>{
    console.log(`Server is running on PORT: ${PORT}`);
})