let candles=[]

function generateCandles(){

candles=[]

for(let i=0;i<10;i++){

let open=100+Math.random()*10
let close=open+(Math.random()-0.5)*6
let high=Math.max(open,close)+Math.random()*3
let low=Math.min(open,close)-Math.random()*3

candles.push({open,close,high,low})

}

detectPattern()
drawChart()

}

function detectPattern(){

let last=candles[candles.length-1]

let body=Math.abs(last.close-last.open)
let range=last.high-last.low

let pattern="No clear pattern"

if(body < range*0.1){
pattern="Doji"
}
else if(last.close > last.open){
pattern="Bullish Candle"
}
else{
pattern="Bearish Candle"
}

document.getElementById("pattern").innerText="Pattern: "+pattern

}

function drawChart(){

let canvas=document.getElementById("chart")
let ctx=canvas.getContext("2d")

/* make canvas responsive */
canvas.width = canvas.offsetWidth
canvas.height = canvas.offsetWidth * 0.5

ctx.clearRect(0,0,canvas.width,canvas.height)

/* find price range */
let highs=candles.map(c=>c.high)
let lows=candles.map(c=>c.low)

let max=Math.max(...highs)
let min=Math.min(...lows)

let candleWidth=canvas.width/(candles.length*2)

candles.forEach((c,i)=>{

let x=(i+1)*candleWidth*2

let scale=canvas.height/(max-min)

let openY=canvas.height-(c.open-min)*scale
let closeY=canvas.height-(c.close-min)*scale
let highY=canvas.height-(c.high-min)*scale
let lowY=canvas.height-(c.low-min)*scale

/* wick */
ctx.strokeStyle="white"

ctx.beginPath()
ctx.moveTo(x,highY)
ctx.lineTo(x,lowY)
ctx.stroke()

/* candle body */
ctx.fillStyle=c.close>c.open?"green":"red"

let bodyHeight=Math.abs(openY-closeY)

ctx.fillRect(x-candleWidth/2,
Math.min(openY,closeY),
candleWidth,
bodyHeight)

})

}

generateCandles()