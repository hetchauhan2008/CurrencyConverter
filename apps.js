let BaseUrl="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies"
let dropdowns=document.querySelectorAll(".dropdown select");
const btn =  document.querySelector("form button");
let fromCurr = document.querySelector(".from select");
let toCurr = document.querySelector(".to select");
let msg = document.querySelector(".msg");

for(let select of dropdowns){
    for(currCode in countryList){
    let newOption = document.createElement("option");
    
    newOption.innerText=currCode;
    newOption.value = currCode;
    if(select.name==="from"&& currCode==="USD"){
        newOption.selected="selected";  
    }
    else if(select.name==="to"&& currCode==="INR"){
        newOption.selected="selected";  
    }
    select.append(newOption);


}
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    })
}

const updateFlag=(element)=>{
    currCode = element.value;
    let countryCode =  countryList[currCode];

    let newSrc= `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src=newSrc;
}

btn.addEventListener("click",(evt)=>{
    evt.preventDefault();
    updateExchage();
});

const updateExchage=async()=>{
     let amount= document.querySelector(".amount input");
    let amtval= amount.value;
    if(amtval==="" || amtval<1){
        amtval=1; 
        amount.value="1";
    }

    const URL =`${BaseUrl}/${fromCurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);


    let data = await response.json();
    let rate=data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

    let amountt = amtval * rate;
    let finalamount = Number(amountt).toFixed(2);
    msg.innerText=`${amtval} ${fromCurr.value} = ${finalamount} ${toCurr.value}`;
}

window.addEventListener("load",()=>{
    updateExchage();
})