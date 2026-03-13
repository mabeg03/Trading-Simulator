let chart;

let candles=[];
let patternMarkers=[];

let showPatterns={
doji:true,
hammer:true,
engulfing:true
};
function generateCandles(){

candles=[];

let price=100;

for(let i=0;i<50;i++){

let open=price;
let close=open+(Math.random()-0.5)*5;
let high=Math.max(open,close)+Math.random()*3;
let low=Math.min(open,close)-Math.random()*3;

price=close;

candles.push({
x:i,
o:open,
h:high,
l:low,
c:close
});

}

}

function detectPatterns(){

patternMarkers=[];

for(let i=1;i<candles.length;i++){

let c=candles[i];
let prev=candles[i-1];

let body=Math.abs(c.o-c.c);
let range=c.h-c.l;

if(body < range*0.1 && showPatterns.doji){

patternMarkers.push({
x:c.x,
y:c.h,
label:"Doji"
});

}

if((c.h - Math.max(c.o,c.c)) < body &&
(Math.min(c.o,c.c)-c.l) > body*2 &&
showPatterns.hammer){

patternMarkers.push({
x:c.x,
y:c.l,
label:"Hammer"
});

}

if(prev.c < prev.o && c.c > c.o &&
c.o < prev.c && c.c > prev.o &&
showPatterns.engulfing){

patternMarkers.push({
x:c.x,
y:c.h,
label:"Bullish Engulfing"
});

}

}

}
function generateData(){

generateCandles();

detectPatterns();

drawChart();

}

function drawChart(){

let ctx=document.getElementById("chart");

if(chart){
chart.destroy();
}

chart=new Chart(ctx,{

type:"candlestick",

data:{
datasets:[

{
label:"Price",
data:candles
},

{
type:"scatter",
label:"Patterns",
data:patternMarkers,
backgroundColor:"red",
pointRadius:5
}

]

},

options:{

plugins:{
tooltip:{
callbacks:{
label:function(context){

if(context.raw.label){
return context.raw.label;
}

}
}
}

}

}

});

}
function togglePattern(type){

showPatterns[type]=!showPatterns[type];

detectPatterns();

drawChart();

}