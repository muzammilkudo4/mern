fetchUserData()
.then((user)=>{
    console.log("user",user)
    return fetchUserPosts(user.id)
})
.then((posts)=>{
    console.log("posts",posts)
    return fetchPostCommnets(posts[0].id);

})
.then((comments)=>{
    console.log("comments",comments);
})
.catch((error)=>{
    console.log("Error",error);
})
async function getUserContent({
    try{
        const user=awaitfetchUserData()
        console.log("user",user)
        const posts=await fetchUserPosts(user.id)
        console.log("posts",posts)
        const commnets=await fetchPostComments(posts[0])
    }
})
function normalGreeeting(){
    return"Hello,student!"
}
console.log(normalGreeting())
async function asyncGreeting(){
    return "Hello,student!"

}
console.log(asyncGreeting())
asyncGreeting().then((message)=>{
    console.log(message)
})
async function getCourseName(){
    return"javaScript Fumdamentals";

}
getCourseName().then(name=>console.log(name))
async function getStudentCount(){
    return 50
}
getStudentCount().then(count=>console.log(count))
async function getStudentInfo(){
    return{
        name:"Ali",
        rollNo:101,
        course:"Web development"

    }
}
getStudentInfo().then(info=>console.log(info))
async function divideNumbers(a,b){
    if(b===0){
        throw new Error("cannot divide by zero!")
    
    }return a/b
}
divideNumbers(10,2)
.then(result=>console.log("result",result))
.catch(error=>console.log("Error",error.message))
divideNumbers(10,0)
.then(result=>console.log("Result",result))

.catch(error=>console.log("Error",error.message))
function orderCoffee(){
    console.log("Order placed")
    makeCoffee();
    console.log("Do other things while coffee is being made")
}
async function orderCoffee(){
    console.log("Order placed")
await makeCoffee()
console.log("Coffee received, now I can drink it")
}
function fetchStudentData(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve({name:"Ahmed",grade:"A"})
        },2000)
    })
}
async function displayStudent(){
    console.log("fetching student data")
    const student=await fetchStudentData()
    console.log("student name",student.name)

console.log("Student Grade:",student.grade)
}
function step1(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("step1:Gathering ingrredients");
            resolve()

        },1000)
    })
}
function step2(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("step2:Mixing ingredients")
            resolve()
        },1000)
    })
}
function step3(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("step3:baking in oven")
            resolve()
        },1000)
    })
}

async function bakeCake(){
console.log("starting to bake")
await step1()
await step2(
    await step3()
    console.log("Cake is ready")

}
bakeCake()
function slowTask(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("task completed")
        },2000)
    })
}
async function withoutAwait(){
    console.log("start")
slowTask();
console.log("End")
withoutAwait()
async function withAwait(){
    console.log("start")
    await slowTask();
    console.log("End")
}
withAawait()
function generateRollNumber(){
    return new  Promise((resolve)=>{
        const  delay=Math.random()*2000
        setTimeout(()=>{
            const rollNo=Math.floor(Math.random()*100)+1
            console.log(" generated roll no",rollNo)
            resolve()

        },delay)
    })

}
async function assignRollNumberChaotic(){
    console.log("...starting Assignment...")
    generateRollNumber()
    generateRollNumber()
    generateRollNumber()
    console.log("...assignment complete...")
}
assignRollNumberChaotic()
async function assignRollNumberOrdered(){
    console.log("...starting Assignment...")
    await generateRollNumber()
    await generateRollNumber()
    await generateRollNumber()
    console.log("...assignment complete...")
    assignRollNumberOrdered()
    function processExam(studentName){
        return new Promise((rsolved)=>{
            setTimeout(()=>{
                const score=Math.floor(Math.random()*100)
                console.log(`${studentName}${score}marks`)
                resolve (score)
            },1000)

        })
    }
}
async function gradeExam(){
    console.log("grading started")
    const score1=await processExam("All")
    const score2=await processExam("Sara")
    const score3=await processExam("Ahmed")

    const average=(score1+score2+score3)/3;
    console.log("class Average",average.toFixed(2))
   
} gradeExam()
function cahngeLight(color.duration){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("Traffic Light:${color}")
            resolve()

        },duration)
    })

}
changeLight("RED",3000);
.then(()=>changeLight("YELLOW",1000))
.then(()=>changeLight("Green",1000))
.then(()=>console.log("Traffic cycle complete"))
catch((error)=>console.log("Error",error)
async function trafficLightCycle({
    try{
        await changeLight("RED",3000);
        await changeLight("YELLOW",3000);
        await changeLight("GREEN",3000);
        console.log("Traffic cycle compelete")
    }catch(error){
        console.log("Error",error)
    }
}trafficLightCycle();
function validateEmail(email){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(email.includes("@")){
                resolve(email)
            }else{
                reject("Invalid email")
            }
        },1000)
    })
}
function checkEmailExist(email){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const exists=false
            if(exists){
                reject("Email already registered")

            }else{
                resolve(email);
            }
        },1000)
    })
}
function createUser(email){
    return new Promise((resolve)=>{
        setTimeout()=>{
            resolve({id:123,email:email})

        },1000)
    })
}
validateEmail("user@example.com")
.then((email)=>checkEmialExists(email))
.then((email)=>createUser(email))
.then((user)=>console.log("User created",user))
.catch((error)=>console.log("registered failed",error))
async function registerUser(email){
    try{
        await validateEmail(email);
        await checkEmailExist(email)
        const user=await createUser(email) 
        console.log("User created",user) 
    }catch(error){
        console.log("Registration failed",error)


    }
}registerUser("user@example.com")

function fetchData(){
    return new Promise((resolve)=>{
        setTimeout(()=>resolve([1,2,3,4,5],1000)

    })
}
function processData(data){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            const processed=data.map(num=>num*2);
            resolve(processed);
        },1000)
    })
}
function saveData(data){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("saved",data)
            resolve("success")
        },1000)
    })
}
fetchData()
.then((data)=>{
    console.log("Fetched",data)
    return processData(data)

});
.then((processed)=>{
    console.log("processed",processed)
    return saveData(processed)
})
.then((result)=>console.log("result",result))
.catch((error)=>console.log("Error",error))
async function dataPipeline(){
    try{
        const data=await fetchData()
        console.log("Fetched",data)
        const processed=await processData(data
            console.log("processed",processed)
            const result=await saveData(processed)
            console.log("Result",result)

        )catch(error){
            console.log("Error",error)

        }
    }
}dataPipeline
function riskyOperation(){
    return new promise((resolve,reject)=>{
        const success=Math.random()>0.5;
        setTimeout(()=>{
            if(success){
                resolve("operation successful")
            }else{
                reject("Operation failed");

            }
        },1000)
    })
}
async function performOpration(){
    try{
        console.log("starting operation")
        const result=await riskyOperation();
        console.log(result);
        catch(error){
            console.log("Caught error:",error)
        }
    }
}