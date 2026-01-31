let age=Number(prompt("Age:"));
if(age>18)
{
    console.log("can vote")
}

day="monday";

switch(day){
case "sunday":console.log("sunday")
case "monday":console.log("monday")}
let age1=18
if(age1===18)
{
    console.log("adult");
    console.log("can vote")
}

let year=Number(prompt("Enter year"))
if(
(year%4===0&&year%100!==0)||(year%400===0))
{
    alert(`${year} is a leap year`);
}
else {
    alert(`${year} is not a leap year`)
}

//t total=Number(prompt("Enter cart total:"))
if(total>100){
    let discount=total*0.2
    total=total-discount;
    alert(`20%discount applied! New total:$${total}`)
}
else if(total>50){
    let discount=total*0.1;
    total=total-discount;
    alert(`10% discount is applied! New total:$${total}`);
        


let num1=Number(prompt("enter first number"))
let num2=Number(prompt("enter second number"))
let num3=Number(prompt("enter third number"))
let largest


if(num1>=num2&&num1>=num3)
{
    largest=num1;}
    elseif(num2>=num1&&num2>=num3){
        largest=num2;}
        else{
            largest=num3;

        }
    
alert(`the largest number is ${largest}`);

let str=prompt("enter a string");
if(
(str[0]==='A'||str[0]==='a')&&str.length>5){
    console.log("golden string")
    else{
     console.log(" not a golden string");

    }

}

let quarter=number(prompt("enter quarter(1-4)"))
switch(quarter){
    case 1:
    console.log("january,feb,mar")
    break;
    case 2:
    console.log("apr,may,jun"); break;
    case 3:
        console.log("jul,aug,sep");
break;
case 4:
    console.log(" oct,nov,dec");
    break
}
let name=prompt("what is your name")
let age=prompt("what is your age")
alert(`${name}is ${age}years old`)

let num=Number(prompt("enter a number"))
if(num%10===0){
    console.log("good")
    
} else{
    console.log("bad")
    let secretnumber=7;
    let guess=number(prompt("guess the number(1-10)"))
}if(guess===secretnumber){
    alert("correct!you won!");

}else{
    alert("wrong!the number was"+secretnumber)

}
let username=prompt("enter username");
let password=prompt("enter password");
if(username==="admin"&& password==="1234"){
    alert("login successful!");
}
else{
    alert("invalid credentials")
}
let score=number(prompt("enter your score"));
let grade;
if(score>=90){
    grade="A";
}
    else if(score>=80){
        grade="B";
    }
else if(score>=70){
    grade="C";

}
else{
    grade="F";

}
alert(`your grade is:"${grade}`)

let temp=number(prompt("what is the temperature"))
if(temp>30)
{
    alert("it's hot!")}
    else if(temp>20){
        qlert("it's warm")
}
else{
    alert("it's cold")
}
let num1=number(prompt("enter first number"))
let num2=number(prompt("enter second number"));
let sum=num1+num2;
alert(`the sum is:$(sum)`);

let color=prompt("favourite color?","blue");
console.log(color);

let ageStr=prompt("enter your age:");
let age=number(ageStr);
if (age>=18){
    alert("you are an adult");
}
else{
    alert("you are a minor")

}

let userName=prompt("what is your name?");
console.log("hello"+userName);

let age=prompt("enter your age")
console.log(typeof age);
let ageNum=Number(age);
console.log(typeof ageNum);

let variable=prompt("your question");

alert("file has been deleted successfully");

let score2=95
alert(`your score is ${score2}!`)

let userName2="Alice";
alert("hello"+userName2+"!");

alert("welcome to our website!");

alert("your message here");

let signal="yellow";
switch(signal){
    case"yellow":console.log("caution");
case"green":console.log("go");
break;
default:
    console.log("invalid");

}
let grade="B";
switch(grade){
    case "A":
        console.log("excellent work");
        break;
        case "B":
            console.log("good job");
            break;
            case "C":
                console.log("you passed");
                break;
                case "D":
                    console.log("need improvement")
                    break;
                case"F":
                console.log("Failed")    
                break;
                default:
                    console.log("invalid grade");

}
let day="saturday";
switch(day){
    case"saturday":
    case"sunday":
    console.log("weekend!")
    break;
    case"monday":
    case"tuesday":
    case"wednesday":
    case"thursday":
    case"friday":
    console.log("weekday");
    break;
    default:
        console.log("invalid day");

}
let day=3;
switch(day)
case 1:
    console.log("monday");
    break;
    case 2:
    console.log("tuesday");
    break;
    case 3:
    console.log("wednesday");
    break;
    case 4:
    console.log("thursday");
    break;
    case 5:
    console.log("friday");
    break;
default:
console.log("weekend");

let signal="yellow";
switch(signal){
case"red":
console.log("stop");
break
    case"yellow":console.log("caution");
    break;
case"green":console.log("go");
break;
default:
    console.log("invalid");}

    if("hello"){
        console.log("truthy");}
        if(0){
            console.log("this wont run");
        }
if(""){
    console.log("this wont run");
}
if([]){
    console.log("arrays are truthy");
}
let score=0;
if(score){
    console.log("youhave"+score+"points");

}else{
    console.log("no points yet");
}
let username="";
if(username){
    console.log("Welcome"+username);
}
else{
    console.log("please enter username");
}
let result=true||(false&&false)
let result2=(true||false)&&false;
console.log(result);
console.log(result2);

let temperature=25;
let isRaining=false;
if((temperature>20&&temperature<30)&&!isRaining){
    console.log("perfect weather for picnic");

}
let isAdmin=false;
let isModerator=true;
let isOwner=false;
if(isAdmin||isModerator||isOwner){
    console.log("access granted");
}
let age=70;
let isStudent=false;
if(age>60||isStudent){
    console.log("10%discount applies");
}
let age=25;
let isCitizen=true;
let hasVoted=false;
if(age>=18&&isCitizen&&!hasVoted){
    console.log("eligible to vote");

}
let username3="";
if(!username3){
    console.log("username is required");

}
console.log(!(5>3))
console.log(!(10<2))
console.log(!(true))
console.log(!(false))

let isWeekend=false;
if(!isWeekend){
    console.log("time to work!")
}
let isLoggedIn=false
if(!isLoggedIn)
{
    console.log("please log in")

}
let isEmergency=true;
let isVIP=false;
if(isEmegency||isVIP){
    console.log("priority access")
}

let isHoliday=false;
let isBirthday=true;
if(isHoliday||isBirthday){
    console.log("day0ff");
}

let age4=65
if(age4<5||age4>60){
    console.log("free admission");
}else{
    console.log("regular price");
}

let day="saturday";
if(day==="saturday"||day==="sunday");
console.log("it's a weekend");

let isWeekend=true;
let isSunny=true;
if(isWeekend&&isSunny){
    console.log("let's go to beach");
}
let username="admin";
let password="secret";
if(username==="admin&&password===secret"){
    console.log("access granted")
}
else{
    console.log("access denied");
}
let score=85;
if(score>=80&&score<=100){
console.log("Grade A")
}
let age=25
let hasLicence=true;
if(age>=18&&hasLicence){
    console.log("can drive")
}else{
    console.log("cannot drive");
}
let num=15;
if(num>0){
    if(num%2===0){
        console.log("positive even number")}
        else{
            console.log("positive odd number")
        }}
        elseif(num<0){
        console.log("negative number")

}else{
    console.log("zero")
}
let age=25;
let isStudent=true;
if(age<18){
    console.log("child ticket $5")
}else{
    if(isStudent){
        console.log("student ticket $8")
    }else{
        console.log("adult ticket $12")
    }
}

let marks=85;
if(marks>=33){
    if(marks>=80){
        console.log("outstanding")
    }}else{
        console.log("pass");

    }else{
        console.log("better luck next time")
    }

    let username="admin";
let password="1234";
if(username==="admin&&password===1234"){
    console.log("login successful")
}
else{
    console.log("invalid credentials");
    
    
let temp=15
if(temp>30)
{
    alert("it's hot!")}
    else if(temp>20){
        qlert("it's warm")
    }else if(temp>10)
    {
        console.log("cool")
    }
else{
    alert("it's cold")}

    let number=7;
    if(number%2===0){
        console.log("even number")
    }else{
        console.log("odd number")
    }

    let age=16;
    if(age>=18){
        console.log("you can vote");
    }else{
        console.log("you cannot vote");
    }

let num=50;
if(num>10){
    console.log("greater than 10");
}elsse if(num>30){
    console.log("greater than 30");
}else if(num>40){
    console.log("greater than 40");
}

let age=35
if(age>=60){
    console.log("senior citizen");
}else if(age>=18){
    console.log("adult");
}else if(age>=13);
{
    console.log("teenager")
}
let speed=85;
if(speed>100){
    console.log("severe speeding-heavy fine");
}else if(speed>80){
    console.log("speeding-warning");
}else if(speed>60){
    console.log("normal speed")
}

let score=75;
if(score>=90){
    console.log("grade A+")
}else if(score>=75){
    console.log("grade A")
}else if(score>=60){
    console.log("grade B")
}else if(score>=33){
    console.log("grade C")
}

let password="secure123";
if(password.length>=8){
    console.log("strong password");
}

let temperature=35;
if(temperature>30){
    console.log("hot outside!")
}

let driverAge=20
if(driverAge>=18){
    console.log("eligible for a license");
}


