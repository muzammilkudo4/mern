const student={
    name:"Alex",
    eng:95,
    math:93,
    phy:97,
    getAvg(){
        let avg=(this.eng+this.math+this.phy)/3
        console.log(`'${this.name}got avg marks=${avg}`)
    }
}
student.getAvg()

const account={
    holder:"Sarah",
    balance:5000,
    this.balance+=amount,
    console.log(`$(this.holder)deposited$${amount}.New balance:$${this.balance}`)

}
account.deposit(500);
const cart={
    items:{"Apple","Banana"};
    total:2
    addItem(item){
        this.items.push(item);
        this.total=this.items.length;
        console.log(`Added${item},Total items:${this.total}`)
    }
}cart.addItem("Orange");
console.log("Program starts");
try{
    console.log(undefinedVariable);
    
}catch(err){
console.log("Caught an error:Variable not found")
}
console.log("program continues")

function divide(a,b)
 {
    try{
        if(b===0){
throw"cannot divide by zero!"

}
return a/b
  }catch(err){
    console.log("Error",err)
    return null
  }
}
console.log(divide(10,2))
console.log(divide(10,0))
functu=ion validateAge{
    try{
        if(age<0){
            throw "Age cannot be negative!"
        }
        if(age>150{
            throw "Age seems unrealistic!"

        }console.log(`Valid age:${age}`)

    }catch(err){
console.log("Validation Error",err)}
    }
    validateAge(25)
    validateAge(-5)
    validateAge(200)
const sum=fuction(a,b){
    return a+b
}
const sum=(a,b=>{
    return a+b
}
const sum=(a,b)=>a+b
const greet=(name)=>{
    return `Hello,${name}`
}
console.log(geet("John"))
const square=(num)=>num*num
console.log(square(5))
console.log(square(10))
const doublr=num=>num*2;
console.log(double(7))
const calculateTotal=(price,tax)=>{
    let total=price+(price*tax)
return total
}
console.log(calculateTotal(100,0.1))
let numbers=[1,2,3,4,5]
let doubled=numbers.map(num=>num*2)
console.log(doubled)
let evens=numbers.filter(num=>num%2===0);
console.log(evens)
console.log("Stating");
setTimeout()=>{
    console.log("this appears after 3 seconds")

},3000)
console.log("continuing")
function greetUser(name){
    setTimeout()=>{
        console.log(`Welcome back${name}`)
    },2000)}
    greetUser("Alice")
    let count=0
    let id=setInteval()=>{
        count++
        console.log(`Count:${count}`)
        if(count===5){
            clearInterval(id)
            console.log("Counter applied")

        }

    },1000);
    let secounds=0
    setInterval()=>{
        seconds++
        console.log(`Elapsed time${seconds}seconds`)
    },1000)

    let intervalId=setinterval()=>{
        console.log("Repeating message")

    },2000);
    setTimeout()=>{
        clearInterval(intervalId)
        console.log("Interval stopped")

    },1000);


    const student={
        name: "Alex",
        marks:95
        getName:function(){
            return this.name
        }
        getMarks()=>{
            return this.marks;
        }

    }
    console.log(student.getName())
    console.log(student.getMarks())

    const user={
        name:"Sarah"
        greet: function(){
            setTimeout(function(){
                console.log(`Hello ${this.name}`)
            },1000)
        }
    }
user.greet()
const user={
    name:"Sarah"
    greet:function(){
        setTimeout(()=>{
            console.log(`Hello ${this.name}`)
        },1000)
    }
}
user.greet()
const counter={
    count:0,
    start:function(){
        setInterval(=>{
            this.count++;
            console.log(this.count)
        },1000);
    }
}
count start();
const calculator={
    value: 0,
    add:(num)=>{
        this.value+=num     
    },
    subtract:function(num){
        this.value-=num;
    }
}