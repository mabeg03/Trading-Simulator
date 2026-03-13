const firebaseConfig = {
  apiKey: "AIzaSyBFURcDje2yhChd704SHQJYGHNwd36KHDw",
  authDomain: "trade-simulator-45f32.firebaseapp.com",
  projectId: "trade-simulator-45f32",
  storageBucket: "trade-simulator-45f32.firebasestorage.app",
  messagingSenderId: "967822768528",
  appId: "1:967822768528:web:70cdba41c37c8f9ef61b15",
  measurementId: "G-0ZTQSE04VQ"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();

let marketRunning=false;
let prices={};
let portfolio={};
let tradeHistory=[];
let transactionCost=1;

let chart;

function generateMarket(){

prices={
AAPL:100+Math.random()*50,
TSLA:200+Math.random()*100,
GOOG:150+Math.random()*80
};

updatePortfolio();

if(!marketRunning){
setInterval(updateMarketPrices,3000);
marketRunning=true;
}

}

function updateMarketPrices(){

Object.keys(prices).forEach(stock=>{

let change = (Math.random()-0.5)*2;

prices[stock] += change;

if(prices[stock] < 1){
prices[stock] = 1;
}

});

updatePortfolio();

}

function buyStock(){

let stock=document.getElementById("stock").value;
let qty=parseInt(document.getElementById("qty").value);

if(isNaN(qty) || qty <= 0){
alert("Please enter a valid quantity");
return;
}

if(!portfolio[stock]){
portfolio[stock]={qty:0,cost:0};
}

let price=prices[stock];

portfolio[stock].cost += price*qty + transactionCost;
portfolio[stock].qty += qty;

tradeHistory.push({
type:"BUY",
stock:stock,
qty:qty,
price:price
});

updatePortfolio();
savePortfolio();

}
function sellStock(){

let stock=document.getElementById("stock").value;
let qty=parseInt(document.getElementById("qty").value);

if(isNaN(qty) || qty <= 0){
alert("Please enter a valid quantity");
return;
}

if(!portfolio[stock] || portfolio[stock].qty<qty){
alert("Not enough shares");
return;
}

let price=prices[stock];

portfolio[stock].qty -= qty;

tradeHistory.push({
type:"SELL",
stock:stock,
qty:qty,
price:price
});

updatePortfolio();
savePortfolio();

}
function updatePortfolio(){

let body=document.getElementById("holdings");
body.innerHTML="";

let totalValue=0;
let totalCost=0;

Object.keys(portfolio).forEach(stock=>{

let qty=portfolio[stock].qty;

if(qty===0) return;

let cost=portfolio[stock].cost;
let price=prices[stock];

let value=qty*price;

let pl=value-cost;

totalValue+=value;
totalCost+=cost;

let row=`
<tr>
<td>${stock}</td>
<td>${qty}</td>
<td>${cost.toFixed(2)}</td>
<td>${price.toFixed(2)}</td>
<td>${pl.toFixed(2)}</td>
</tr>
`;

body.innerHTML+=row;

});

document.getElementById("portfolioValue").innerText=
"Portfolio Value: "+totalValue.toFixed(2);

document.getElementById("profitLoss").innerText=
"Profit/Loss: "+(totalValue-totalCost).toFixed(2);

drawAllocation();

}
function drawAllocation(){

let labels=[];
let data=[];

Object.keys(portfolio).forEach(stock=>{

let qty=portfolio[stock].qty;

if(qty===0) return;

labels.push(stock);
data.push(qty*prices[stock]);

});

let ctx=document.getElementById("allocationChart").getContext("2d");

if(chart){

chart.data.labels = labels;
chart.data.datasets[0].data = data;
chart.update();

}else{

chart = new Chart(ctx,{
type:"pie",
data:{
labels:labels,
datasets:[{
data:data
,
backgroundColor:[
"#4CAF50",
"#2196F3",
"#FF9800",
"#E91E63",
"#9C27B0"]
}]
}
});

}

}

function savePortfolio(){

let user = auth.currentUser;

db.collection("users").doc(user.uid).update({
portfolio: portfolio
});

}

function loadPortfolio(){

let user = auth.currentUser;

db.collection("users").doc(user.uid).get()
.then(doc=>{

if(doc.exists){

portfolio = doc.data().portfolio || {};

updatePortfolio();

}

});

}

auth.onAuthStateChanged((user)=>{

if(user){

loadPortfolio();

}else{

console.log("No user logged in ");

}

});