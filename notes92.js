let numbers=[1,2,3,4,5]
let sum=numbers.reduce((total,num)=>{
    return total+num;

},0);
console.log(sum)
let numbers1=[2,3,4,5]
let product=numbers1.reduce((result,num)=>result*num,1);
console.log(product)
let cart=[
    {item:"Shirt",price:500},
    {item:"Shoes",price:1200},
    {item:"Hat",price:300}
];
let total=cart.reduce((sum,product)=>sum+product.price,0);
console.log(total)
let fruits=["apple","banana","apple","mango","apple","banana"];
let count=fruits.reduce((counter,fruit)=>{
    counter[fruit]=(counter[fruit]||0)+1;
return counter;
},{});
console.log(count);
let nested=[[1,2],[3,4],[5,6]];
let flat=nested.reduce((acc,arr)=>acc.concat(arr),[]);
console.log(flat);
let words=["hi","hello","hey","goodbye"]
let longest=words.reduce((longest,word)=>{
    return word.length>longest.length?word:longest;},"");
    console.log(longest)
    let items=[
        {name:"Apple",type:"fruit"},
        {name:"Carrot",type:"vegetable"},
        {name:"Banana",type:"fruit"},
        {name:"potato",type:"vegetable"}]
        let grouped=items.reduce((result,item)=>{
            if(!result[item.type]){
                result[item.type]=[];}
                result[item.type].push(item.name);
                return result;
            
            
        },{});
        console.log(grouped);
        let scores=[85,90,78,92,88];
        let sum1=scores.reduce((total,score)=>total+score,0)
let average=sum1/scores.length;
console.log(average);
let numbers2=[45,78,23,89,34,12]
let max=numbers2.reduce((maximum,num)=>{
    return num>maximum?num:maximum;

});
   console.log(max)

let numbers3=[45,78,23,89,34];
let max1=numbers3.reduce((maximum,num)=>{
    return num>maximum?num:maximum;

},numbers3[0]);
console.log(max)
let numbers4=[45,78,23,89,34,12];
let min=numbers4.reduce((minimum,num)=>{
    return num<minimum?num:minimum;
});
console.log(min)
let products1=[
    {name:"Laptop",price:50000},
    {name:"Mouse",price:500},
    {name:"Maonitor",price:15000}
];
let maxPrice=products1.reduce((max,product)=>{
    return product.price>max?product.price:max;
},0)
console.log(maxPrice)
let students=[
    {name:"Rahul",marks:85},
    {name:"Priya",marks:92},
    {name:"Arjun",marks:78}
];
let topper=students.reduce((highest,student)=>{
    return student.marks>highest.marks?student:highest;

});
console.log(topper)
function greet(name="Guest"){
    console.log(`Hello,${name}`);

}
greet("Alice");
greet();
function calculateTotal(price,taxRate=0.18){
    return price+(price*taxRate)};
    console.log(calculateTotal(1000));
    console.log(calculateTotal(1000,0.10))
    function createUser(name,age=18,country="India"){
        return{name,age,country};}
        console.log(createUser("Raj"))
        console.log(createUser("Priya",25))
console.log(createUser("Tom",30,"USA"));
function power(base,exponent=2){
    return base**exponent;
}
console.log(power(5))
console.log(power(5,3));
console.log(power(2,4))
function applyDiscount5(price,discount=10){
    return price-(price*discount/100);
    console.log(applyDiscount5(1000));
    console.log(applyDiscount5(1000,20))
}
function getElements(arr,start=0,end=arr.length){
    return arr.slice(start,end);

}
let numbers5=[1,2,3,4,5]
console.log(getElements(numbers));
console.log(getElements(numbers,2))
console.log(getElements(numbers,1,3))
function multiply(a,b=a*2){
return a*b;}
console.log(multiply(5))
console.log(multiply(5,3));
let original=[1,2,3,4]
let copy=[...original];
console.log(copy)
copy.push(5);
console.log(original)
console.log(copy)
let arr1=[1,2,3]
let arr2=[4,5,6];
let merged=[...arr1,...arr2]
console.log(merged)
let numbers6=[2,3,4]
let expanded=[1,...numbers6,5,6]
console.log(expanded)
let fruits2=["apple","banana"];
let vegetables=["carrot","potato"];
let dairy=["milk","cheese"];
let groceries=[...fruits,...vegetables,...dairy];
console.log(groceries)
let word="HELLO";
let letters=[...word];
console.log(letters)
let start=[1,2];
let end=[5,6];
let middle=[3,4];
let complete=[...start,...middle,...end];
console.log(complete)
function sum(a,b,c){
    return a+b+c;}
    let numbers7=[1,2,3]
    console.log(sum(...numbers7))
let numbers8=[45,78,23,89,34]
let max2=Math.max(...numbers)
console.log(max2)
let original1={name:"John",age:25};
let copy=(...original);
console.log(copy);
copy.age=30;
console.log(original);
console.log(copy)
let user={name:"Alice",age:22};
let updatedUser={...user,city:"Mumbai"}
console.log(updatedUser)
let user={
    name:"Tony Stark",
    email:"tony@stark.com",
    age:45
}
let updatedUser1={
    ...user,
    email:"ironman@stark.com"
    city:"NewYork"
    
}console.log(updatedUser)
let personal={name:"Rahul",age:25}
let contact={email:"rahul@email.com",phone:"9876543210"}
let address={city:"Delhi",country:India}
let complete={...personal,...contact,...address};
console.log(complete)


