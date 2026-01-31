
function pattern(){
for(i=1;i<=4;i++){
    sum="";
for(j=1;j<=i;j++){
    sum+="*"
}
console.log(sum)
}}
pattern()
function studentinfo()
{
console.log   ( "Name:John Doe",
    "Age=20",
    "Course:JavaScript")
}
studentinfo()
function multiplyThree(a,b,c)
{
  let  result=a*b*c
  console.log(result)
    return result
}
multiplyThree(2,3,4)
multiplyThree(5,5,2)
function IsEligibleToVote(name,age){
if(age<18)
{
    console.log(`${name} is not eligible to vote`)
}else
console.log(`${name} is eligible to vote`)

}
IsEligibleToVote("Alice",20)
IsEligibleToVote("Bob",16)
function findLargest(a,b){
if (a>b)
  {  return a
  }
  else{
    return b
  }}
  let max=findLargest(10,25)
  console.log(max)

  function calculateDiscount(a,b)
  {let dis
  dis=a-a*b/100
return dis
  }
let finalPrice=calculateDiscount(100,20)
console.log(finalPrice)
let salePrice=calculateDiscount(500,10)
console.log(salePrice)
let x=10
function test(){
    let x=20;
    console.log(x)
}
test();
console.log(x)
function calculate()
{
    let result=100;
    return result

}
res=calculate();
console.log(res)


function outer(){
    var msg
msg=console.log("Hello");
function inner(){
msg
}}
outer()

function parent(){
let x=10;
function child(){
    let b=20;
    console.log(a+b)

}
child();
console.log(b)
}
parent()

function divide(a,b){
    return a/b
}
let y=divide(a,b)
console.log(y)
function celsiusToFahrenheit(celsius){
let fahrenheit=(celsius*9/5)+32
return fahrenheit}
let f
f=celsiusToFahrenheit(25)
console.log(f)
function add(a,b)
{
    return a+b
}
function multiply(a,b)
{
    return a*b
}
function executeOperation(a,b,add)

const sayHello=()=>console.log("Hello")

const student={
    name:"Alice";
    marks:[85,90,78,92]
    
    getAverage(a,b,c,d){
        return (a+b+c+d)/4
        
    }
}
const rectangle={
    length:10
    width:5
}
console.log(rectangle.getArea())
console.log(rectangle.getPerimeter()}
)