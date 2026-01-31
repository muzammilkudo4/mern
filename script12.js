let btn=document.querySelector("button")
btn.addEventListener('click',function(){
console.log("button was clicked");
alert("you clicked me!")
});
let button=document.querySelectot("#myBtn")
button.addEventListner("click",function(){
    console.log("first action");
    })
    button.addEventListener("click",function(){
        console.log("second action");
})
let para =document.querySelector("p")
let count=0
para.addEventListener("click",function(){
    count++;
    para.innerText=`You clicked me${count}times!`;
})
let box=document.querySelector(".box");
box.addEventListener("mouseenter",function(){
    box.style.backgroundColor="yellow";
    console.log("Mouse entered!");
})
box.addEventListener("mouseleave",function(){
    box.style.backgroundColor="white";
    console.log("Mouse left!");
})
let hideBtn=document.querySelector("#hideBtn");
let content=document.querySelector("#content");
hideBtn.addEventListener("click",function(){
    if(content.style.display==="none"){
        content.style.display="block";
        hideBtn.innerText="Hide";
    }else{
        content.style.display="none";
        hideBtn.innerText="show";
    }
});
let heading=document.querySelector("h1");
heading.addEventListener("dblclick",function(){
    heading.innerText="you double-clicked me!";
    heading.style.color="red";

})
let card=document.querySelector(".card");
card.addEventListener("mouseenter",function(){
    card.style.transform="scale(1.1)";
    card.style.boxShadow="0 10px 30px rgba(0,0,0,0.3)";

}) 
card.addEventListener("mouseleave",function(){
    card.style.transform="scale(1)"
card.style.boxShadow="0 2px 5px rgba(0,0,0,0.1)";

})
let h1=document.querySelector("h1");
let h2=document.querySelector("h2");
let button=document.querySelector("button");
function changeColor(){
    this.style.backgroundColor="lightblue";
    console.log(this.innerText+"was clicked!");
}
h1.addEventListener("click",changeColor);
h2.addEventListener("click",changeColor);
button.addEventListener("click",changeColor);
let boxes=document.querySelectorAll(".box");
function toggleActive(){
    this.classList.toggle("active");
}
for(let box of boxes){
    box.addEventListener("click",toggleActive);
}
let deleteButtons=document.querySelectorAll(".delete-btn");
function removeItem(){
    this.parentElement.remove();
    console.log("Item deleted!")
}

    for(let btn of deleteButtons){
        btn.addEventListener("click",removeItem);
        }
let  menuItems=document.querySelectorAll(".menu-item");
function highlight(){
    for(let item of menuItems){
        item.style.fontWeight="normal"}
        item.style.fontWeight="bold"
        for(let item of menuitems)
            item.addEventListener("click",highlight)
        
    }
   let input=document.querySelector("input");
   input.addEventListener("keydown",function(event){
    console.log("key",event.key);
    console.log("code",event.code)
   })
   let player=document.querySelector("#player")
   document.addEventListener("keydown",function(event){
    if(event.code==="ArrowUp"){
        console.log("MoveUp");
        player.style.top=(parseInt(player.style.top)-10)+"px";

    }else if(eventcode==="ArrowDown"){
        console.log("MoveDown");
        player.style.top=(psrseInt(player.style.top)+10)+"px"

    }else if(event.code==="ArrowLeft"){
        console.log("MoveLeft");
       player.style.left=(parseInt(player.style.top)-10)+"px"
    }else if(event.code==="ArrowRight"){
         console.log("MoveRight")
         player.style.left=(psrseInt(player.style.top)+10)+"px"
    }
   })
   let searchBox=document.querySelector("#search");
   searchBox.addEventListener("keydown",function(event){
    if(event.key==="Enter")
    {
        console.log("Searching for:",searchBox.value);
        alert("You searched for:"+searchBox.value);

    } 
   })
   document.addEventListener("keydown",function(event){
    if(event.ctrlKey&&event.key==="s"){
        event.preventDefault()
        console.log("custom save triggered");
        alert("content saved");

    }
   });
   let textarea=document.querySelector("textarea");
   let counter=document.querySelector("#counter")
   textarea.addEventListener("keyup",function(){
    let length=textarea.value.length
counter.innerText=length+"/100 cahracters";
if(length>100){
    counter.style.color="red";
 } else{
        counter.style.color="black":
    }

})
let form=document.querySelector("form");
form.addEventListener("submit",function(event){
    event.preventDefault();
    console.log("form submitted!")
})
let loginForm=document.querySelector("#loginForm");
loginForm.addEventListener("submit",function(event){
    event.preventDefault();
    let username=document.querySelector("#username").value;
    let password=document.querySelector("#password").value;
    console.log("Username",username)
console.log("Password",password);
alert("Welcome",+username+"!");
})
let signupForm=document.querySelector("#signup");
signupForm.addEventListener("submit",function(event){
    event.preventDefault()
    let email=document.querySelector("#email")
    let age=document.querySelector("#age")
    if(age<18){
        alert("you must be 18 or older to signup!");

    }else if(!email.includes("@")){
        alert("please enter a valid email");

    }else{
        alert("Signup successful");
        console.log("User registered",email)
    }
})
let searchForm=document.querySelector("#searchForm");
let results=document.querySelector("#result");
searchForm.addEventListener("submit",function(event){
    event.preventDefault();
    let query=document.querySelector("#searchInput").value
results.innerText=`You searched for:"$(query)"`;
document.querySelector("#searchInput").value="";

})
let nameInput=document.querySelector("#name");
let btn=document.querySelector("#submitBtn");
btn.addEventListener("click",function(){
    let userName=nameInput.value;
    console.log("Name entered:",userName);
})
let form=document.querySelector("form");
form.addEventListener("submit",function(event){
    event.preventDefault();
    let fristName=document.querySelector("#firstName").value
let lastName=document.querySelector("#lastName").value
let email=document.querySelector("#email").value
console.log("Full Name:",firstName+""+lastName)
console.log("Email:",email)
})
let dropdown=document.querySelector("#country")
let btn=document.querySelector("#selectBtn");
btn.addEventListener("click",function(){
    let selected=dropdown.value
console.log("selectedcountry",selected)
alert("you selected"+selected)
})
let textArea=document.querySelector("textarea");
let counter=document.querySelector("#charCount");
textrArea.addEventListener("input",function(){
    let count=textArea.value.length;
    counter.innerText=count+"characters";
})
let nameField=document.querySelector("#name");
nameField.addEventListener("change",function(){
    console.log("final name",nameField.value);
    alert("Name saved"+nameField.value);
})
let searchBox=document.querySelector("#search");
let suggestions=document.querySelector("#suggestions");
searchBox.addEventListener("input",function(){
    let query=searchBox.value;
if(query.length>0){
    auggestions.innerHTML=
    <p>Searching for:${query}</p>
     <p>Result 1:${query}tutorial</p>
     <p>Result 2:${query}guide</p>
}else{
    suggestions.innerHTML="";
}
})
let password=document.querySelector("#password");
strength=document.querySelector("#strength");
password.addEventListener("input",function(){
    let length=password.value.length;
    if(length<4){
        strength.innerText="Weak";
        strength.style.color="red";

    }else if(length<8){
        strength.innerText="Medium";
        strength.style.color="orange";
    }else{
        strength.innerText="strong";
        stregth.style.color="green";
    }
})
let input=document.querySelector("#myInput");
input.addEventListener("input",function(){
    console.log("Typing...",input.value);
})
input.addEventListener("change",function(){
    console.log("Final value:",input.value);
    alert("You entered:"+input.value)
})
<h1>Live Text Editor</h1>
<input type="text"id="textInput"placeholder="Type something">
<p id ="display">Your text will appear here... </p>   

let input=document.querySelector("#textInput")
let display=document.querySelector("#display");
input.addEventListener("input",function(){
    display.innerText=input.value;
})
let input=document.querySelector("#textInput");
let display=document.querySelector("#display");
let clearBtn=document.querySelector("#clearBtn");
let boldBtn=document.querySelector("#boldBtn");
input.addEventListener("input",function(){
    display.innerText=input.value;  
})
clearBtn.addEventListener("click",function(){
    input.value="";
    display.innerText="your text will appear here..."
});
boldBtn.addEventListener("click",function(){
    if(display.style.fontWeight==="bold"){
        display.style.fontWeight="normal";

    }else{
        display.style.fontWeight="bold";
    }
})