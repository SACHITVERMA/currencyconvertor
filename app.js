let dropdown= document.querySelectorAll(".dropdown select");
let btn=document.querySelector(".container button");
let from=document.querySelector(" .from select");
let to=document.querySelector(" .to select");
let msg =document.querySelector(".result");

for(let slect of dropdown ){
 for( currcode in countryList)
{
   let newoption= document.createElement("option");
    newoption.innerText= currcode;
    newoption.value=currcode;
    if(slect.name==="fromcurrency" && currcode==="USD"){
        newoption.selected="selected";
    }
    else if(slect.name==="tocurrency" && currcode==="AUD"){
        newoption.selected="selected";
    }
    slect.append(newoption);
}
slect.addEventListener("change", (event) => {
    loadflag(event.target);
});

}
const loadflag=(element)=>{
      
let currcode=element.value;
let country= countryList[currcode];
let imgsrc = `https://flagsapi.com/${country}/flat/64.png`;
 let img = element.parentElement.querySelector("img");
img.src=imgsrc;
}

btn.addEventListener("click",async(evt)=>
{
let amount=document.querySelector(".amount");
let amtval =amount.value;
// convertCurrency(amtval,from.value,to.value);
// msg.innerText=100  *amtval;
// console.log(msg);
//console.log(fromcurrency.value,tocurrency.value);
//  const URL = `${baseUrl}/${fromcurrency.value.toLowerCase()}`;
 //let response= await fetch (`https://api.frankfurter.app/latest?amount=10&from=USD&to=INR);
    

// async function convertCurrency(amount, from, to) {
  const res = await fetch(`https://api.frankfurter.app/latest?amount=${amtval}&from=${from.value}&to=${to.value}`);
  const data = await res.json();
//    let rate = data.rates[to];
//    console.log(rate);
   let finalAmount = data.rates[to.value];
   if (finalAmount === undefined) {
      msg.innerText = "Conversion failed.";
      console.log("Conversion failed: Invalid currency or API error.");
   } else {
      msg.innerText = `${amtval} ${from.value} = ${finalAmount} ${to.value}`;
      console.log(`${amtval} ${from.value} = ${finalAmount} ${to.value}`);
   }

});

