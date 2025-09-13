const HYP = document.getElementById("HYP");
const ADJ = document.getElementById("ADJ");
const OPP = document.getElementById("OPP");
const Solve = document.getElementById("Solve");
const answer = document.getElementById("answer");
let fig1;
let fig2;
let fig3;

function pyth(){
  fig1 = Number(HYP.value);
  fig2 = Number(ADJ.value);
  fig3 = Number(OPP.value);
if(HYP.value == '' && ADJ.value == '' && OPP.value == ''){
answer.textContent ='Please Fill in Values'
}
else if(HYP.value == '' && ADJ.value == fig2 && OPP.value == fig3)
  {
    let temp1 = Math.sqrt((fig2 **2) + (fig3**2))
  answer.textContent = `HYP is equals to ${temp1}`

}
else if(HYP.value == fig1 && ADJ.value == '' && OPP.value == fig3)
  {
    let temp2 = Math.sqrt((fig1 **2) - (fig3**2))
  answer.textContent = `ADJ is equals to ${temp2}`

}
else if(HYP.value == fig1 && ADJ.value == fig2 && OPP.value == '')
  {
    let temp3 = Math.sqrt((fig1 **2) - (fig2**2))
  answer.textContent = `OPP is equals to ${temp3}`

}
else{
  answer.textContent = 'Please fill in all details'
}}
