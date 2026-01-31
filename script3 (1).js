


let number=-5
if(number>0)
  {  console.log("positive")
  }
  if(number==0)
  {
    console.log("zero")
  }
  if(number<0)
  {
    console.log("negative")
  }

let driverAge=17;
if(driverAge>=18)
{
    console.log("eligible for license")
  }
  else{
    console.log("not eligible for license")

  }

  let marks=85
  if(marks>=90)
  {
    console.log('A')
  }
  else(marks>=80&&marks<89)
  {
    console.log('B')
  }

  let username="admin";
  let password="12345"
  if(username=="admin"&&password=="12345")
  {
    console.log("login successful")
  }

  let day="Monday"
  if (day=="saturday"||day=="sunday")
    {console.log("weekend")}
else{
console.log("weekday")
}

let age=25;
if(age<12)
console.log("ticket:$5")
if(age>=12&&age<60)
console.log("ticket:$8")
if(age>=60)
console.log("ticket:$6")

let orderTotal=40
let isPremium=true
if(orderTotal>50||isPremium)
    console.log("free shipping")

let marks2=75
if(marks2>=33)
    console.log("pass")
    if(marks2>=80)
        console.log("pass with distinction")
    if(marks2<33)
       console.log("fail")

    let temperature=25
    let isRaining=false
    if(temperature>30)
        console.log("Hot Day")
    if(temperature<30&&temperature>20)
       if(isRaining=true)
        console.log("Pleasant but rainy")
if(isRaining=false)
    console.log("Perfect weather")
if (temperature<20)
    console.log("cold day")

let dayNum="3"
switch(dayNum){

case "1":console.log("monday")
break;
case "2":console.log("tuesday")
break;
case "3":console.log("wednesday")
break;
}

let signal="yellow"
switch(signal)
{
 case"red":console.log("stop");
 break;
 case"yellow":console.log("caution");
 break;
 case"green":console.log("go");
 break;
}

let month=7;
switch(month)
{ 
    case"12,1,2":console.log("winter");
    break;
    case"3,4,5":console.log("spring");
    break;
    case"7":console.log("summer");
    break;
    case"12,1,2":console.log("winter");
    break;
}

let username3="";
if(username3=="")
     console.log("Please enter username")
    else
console.log("Welcome[username3]")

    let score=0
    if(score==0)
        console.log("no score yet")
   

let age4=20;
let isCitizen=true;
let hasVoted=false;
if(age4>=18){
    if(isCitizen=true){
        if(hasVoted=false)
        {
            console.log("can vote")}}}
  let total=120 


if(total>100) 
    total-=0.15*total;
console.log(total)


let age5=
prompt("age:")
if(age5 >=18){
    alert("can vote")}
else{
  alert("cannot vote")
}
   
let secretNumber=7
let guess=prompt("guessed no:")
if (secretNumber===guess)
{
    alert("Congratulations")

}
//enetered no: 7

let str="Amazing";
if(str[0]=='a'||'A'&&str.length>5)
    console.log("Golden")

let num1=45
let num2=67
let num3=52
if(num1>num2&&num3)
    console.log("s greatest")
 if(num2>num1&&num2>num3)
        console.log(" greatest")
    else 
    console.log("is greatest")

   
    let quarter=2
    
    switch (quarter){
    case"1":console.log("qarter1:jan,feb,mar");break;

case "2":console.log("quarter:apr,may,jun");break;
    }

    let number8=prompt("enter no:")
    {
        if(number8%10==0)
        {
            console.log("good")

        }
        else
        {
            console.log("bad")

        }
    }
let num=14
if(num%7==0&&num%2==0)
{
    console.log("special no")

}
else if (num%7==0&&num%2==1)
{
    console.log("luckynumber")

}
elseconsole.log("regular no")

     let num=15
if(num%3&&num%5==0)
    console.log("FizzBuzz");
if(num%3==0)
    console.log("Fizz")
    if(num%5==0)
    console.log("Buzz")


    



