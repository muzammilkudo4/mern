console.log("step1:starting the program")
console.log("step2:doing some work")
console.log("finishing up")
console.log("before the long calculation")
for(let i=0;5000000000;i++ ){

}
console.log("after the long calculation");
let x=10;
let y=20;
let sum=x+y;
console.log(sum);
let name="Alice";
let greeting="Hello"+name;
console.log(greeting)
console.log("starting")
setTimeout(()=>{
    console.log("This appears after 2 seconds")
},2000)
console.log("Ending")
function fibonacci(n){
    if(n<=1)return n;
      return fibonacci(n-1)+fibonacci(n-2)
    }
   console.log("calculating")
   let result=fibonacci(40);
   console.log("Result",result);
   console.log("Done!");
   fetch('https://api.example.com/data')
.then(response=>response.json())
.then(data=>console.log(data));
console.log("request sent,but not waiting!")
console.log("1.program starts")
setTimeout(()=>{
    console.log("2.this runs after 2 seconds");
},2000);
console.log("3.program continues immediately")
console.log("open cgc portal")
setTimeout(()=>{
    console.log("Header loaded");
},1000);
setTimeout(()=>{
    console.log("student data loaded");
},2000)
setTimeout(()=>{
    console.log("Footer loaded")
},500);
console.log("portal structure ready")
function submitForm(){
    console.log("submitting form...")
    setTimeout(()=>{
        console.log("form submitted successfully!");
        console.log("Redirecting to dashboard...")
    },1500)
    console.log("please wait...");

}
submitForm()
function greet(name,callback){
console.log("Hello,"+name);
callback();
}
function sayGoodbye(){
    console.log("goodbye!");

}
greet("Alice",sayGoodbye)
function fetchStudentData(studentId,callback){
    console.log("fetching data for student ID:",studentId);
    setTimeout(()=>{
        let studentData={
            id:"studentId",
            name:"Rahul Sharma",
            course:"Computer Science"
        };
        console.log("Data fetched successfully!");
        callback(studentData)
    },2000);
}
function displayStudent(data){
    console.log("Displaying student:")
    console.log("Name",data.name);
    console.log("course:",data.course);
}
fetchStudentData(101,displayStudent);
function serviceVehicle(carModel,phoneNumber){
    console.log("Received",carModel,"for service");
    console.log("customer can leave now");
    setTimeout(()=>{
        console.log("service complete!");
        phoneNumber()
    },3000);
}
function customerCallback(){
    console.log("Ring ring!Your car is ready!");
    console.log("customer returns to pick up car");
}
serviceVehicle("HondaCity",customerCallback)
function changeColor(color,delay,callback){
    setTimeout(()=>{
        document.body.style.backgroundColor=color;
        console.log("changed to",color);
        if(callback)callback();

    },delay);}
    changeColor("red",1000,()=>{
        changeColor("orange",1000,()=>{
            changeColor("green",1000,()=>{
                changeColor("blue",1000,()=>{
                  console.log("All colors done!");
                })
            })
        })
    })
function registerUser(username,callback){
    setTimeout(()=>{
        console.log("User registered",username);
        callback()
    },1000);
}
function sendVerifationEmail(callback){}
setTimeout(()=>{
    console.log("verification email sent");
    callback()
},1000);
function updateDatabase(callback){
    setTimeout(()=>{
            console.log("Database updated");
            callback();
        },1000);
function sendWelcomeSMS(callback){
    setTimeout(()=>{
        console.log("welcome SMS sent");
        callback()
    },1000)
}
registerUser("john_doe".at()=>{
    sendVerificationEmail(()=>{
        updateDatabase(()=>{
            sendWelcomeSMS(()=>{
                console.log("registration complete")
            })
        });
    });
});
getData(err,data)=>{
    if(err){
        console.error("Error in getData");

    }else{
        processData(data,(err,result)=>){
            if(err){
                console.error("Error in processData")

            }else{
                saveData(result,(err,saved)=>{
                    if(err){
                        console.error("Errorin saveData")

                    }else{
                        console.log("success!")
                    }
                })
            }
        }
    }
}
let myPromise=new Promise((resolve,reject)=>{
    let success=true;
    if (success){
        resolve("operation successful")
    }else{
      reject("operation failed")
    }
})
let internetSpeed="fast";
let downloadFile=new Promise((resolve,reject)=>{
    console.log("Download started");
    setTimeout(()=>{
        if(internetSpeed==="fast"){
            resolve("File downloaded successfully!");
        }else{
            reject("Download failed:slow internet");
        }
    },2000)
})
console.log("Download initiated");
console.log(downloadFile);
function saveToDatabase(data){
    return new Promise((resolve,reject)=>{
        console.log("Saving to database");
        setTimeout(()=>{
            let dbAvailable=true;
            if(dbAvailable){
                resolve({
                    message:"Data saved successfully";
                    id:12345,
                    timestamp:new Date()
                });
            }else{
                reject("Datebase connection failed");
            }
        },1500)
    })
}
let savePromise=saveToDatabase({name:"John",age:25})
console.log(savePromise)
let promise=new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("Success!Data is here")
    },1000)
});
promise.then((message)=>{
    console.log(message);
})
let promise=new Promise((resolve,reject)=>{
    setTimeout(()=>{
        reject("Error!something went wrong")
    },1000)
})
promise.catch((error)=>{
    console.log(error)
});
let loginStatus="success";
let loginPromise=new Promise((resolve,reject)=>{
    setTimeout(()=>{
        if(loginStatus==="success"){
            resolve("Login successful!Welcome back");
        }else{
            reject("Login failed!Invalid credentials")
        }
    },1500)
})
loginPromise
.then((message)=>{
    console.log("",message);
    console.log("redirecting to dashboard...")
})
.catch((error)=>{
    console.log("",error);
    console.log("please try again")
});
function fetchUserProfile(userId){
    return new Promise((resolve,reject)=>{
        console.log("Fetching user profile");
        setTimeout(()=>{
            if(userId>0){
                resolve({
                    id:userId
                    name:"Priya Sharma";
                    email:"priya@example.com";
                    role:"student"
                })
            }else {
                reject("Invalid userID");

            }
        },2000);
    })
}
fetchUserProfile(101)
.then((user)=>{
    console.log("User found");
    console.log("Name",username);
    console.log("Email".useremail)
})
.catch((error)=>{
    console.log("Error:",error)
});
fetchUserProfile(-1)
.then((user)=>{
    console.log("User found!",user)
})
.catch((error)=>{
    console.log("Error:",error);
})
let loadingSpinner=true;
fetchData()
.then((data)=>{
    console.log("Data:",data);
})
.catch((error)=>{
    console.log("Error",error);
})
.finally(()=>{
    loadingSpinner=false;
    console.log("Loading complete-hide spinner")
})
function step1(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("step 1 complete");
            resolve("Data from step 1")
        },1000);
    })
}
function step2(previousData){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("step2 complete")
            console.log("received",previousData)
            resolve("Data from step2")
        },1000)
    })
}
function step3(previousData){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("step3 complete");
            console.log("received:"previousData);
            resolve("Final result");
        },1000);
    })
}
step1()
.then((result1)=>{
    return step2(result1);
})
.then((result2)=>{
return step3(result2)
})
.then((finalResult)=>{
    console.log("All done!",finalResult)
})
.catch((error)=>{
    console.log("Error at some step",error)
})
changeColor("red",1000,()=>{
    changeColor("orange",1000,()=>{
        changeColor("green",1000,()=>{
            changeColor("blue",1000,()=>{
                console.log("Done!")
})
})
})
})
function changeColorPromise(color,delay){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            document.body.style.backgroundColor=color;
            console.log("Changed to ",color);
            resolve();

        },delay);
    })
} 
changeColorPromise("red",1000)
.then(()=>{
    return changeColorPromise("orange",1000)
})
.then(()=>{
    return changeColorPromise("green",1000)
})
.then(()=>{
    return changeColorPromise("blue",1000)
})
.then(()=>{
    console.log("All colors complete!")
})
.catch((error)=>
{
    console.log("Error:",error)
})
registerUser("john_doe".()=>{
    sendVerificationEmail(()=>{
        updateDatabase(()=>{
            sendWelcomeSMS(()=>{
                console.log("Registartion complete!")
            })
        })
    })
})
function registerUser(username){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("User registered:",username)
            resolve(username);},1000)
    })
}
function sendVerificationEmail(username){
return new Promise((resolve)=>{
    setTimeout(()=>{
        console.log("verification email sent to",username)
        resolve(username);
},1000)
})
}
function updateDatabase(username){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("Database updated for",username);
            resolve(username);
        },1000)
    })
}
function sendWelcomeSMS(username){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("Welcome SMS sent to",username);
            resolve(username);
        },1000)
    })
}
registerUser("john_doe")
.then(sendVerificationEmail)
.then(updateDtabase)
.then(sendWelcomeSMS)
.then((username)=>{
    console.log("Registration complete for",username)
})
.catch((error)=>{
    console.log("Registration failed:",error)

})
function getUser(userId){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve({id:userId,name:"Alice"});

        },1000)
    })
}
function getUserOrders(user){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve({user:user,orders:["Order1","Order2","Order3"]

            });

        },1000)
    })
}
function calculateTotal(data){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve({
                user:data.user,
                orders:data.orders,
                total:2500
            })
        },1000)
    })
}
getUser(101)
.then((user)=>{
    console.log("Got user:",username);
    return getUserOrders(user)
})
.then((finalData)=>{
    console.log("User:",finalData.user.name)
    console.log("Total orders:",finalData.orders.length)
    console.log("Total amount:",finalData.total);

})
.catch((error)=>{
    console.log("Error:",error);
});
function checkResult(marks){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(marks>=40){
                resolve("passed!congratulations!")
            }else{
                reject("Failed.Better luck next time.");

            }
            
        },1000)
    })
}
checkResult(75)
.then((message)=>SVGForeignObjectElement.log(message))
.catch((error)=>console.log(error))
function login(username){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("Logged in as",username);
            resolve(username);
        },1000)
    })
}
function fetchProfile(username){
    return new Promise((resolve)=>{
        setTimeout (()=>{
            resolve({username:username,bio:"Web Developer"});
        },1000)
    })
}
Function fetchPosts(profile){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve({
                profile:profile,
                posts:["post1","post2","post3"]
            })
        },1000)
    })
}
login("alice_dev")
.then(fetchProfile)
.then(fetchPosts)
.then((data)=>{
    console.log("Profile:",data.profile)
    console.log("Posts",data.posts);

})
.catch((error)=>console.log("Error:",error))
function randomOperation(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let random=Math.random();
            if(random>0.5){
                resolve("Success!random value"+random)

            }else{
                reject("Failed!Random value:"+random)

            }
        },1000)
    })
}
randomOperation()
.then((message)=>console.log("",message))
.catch((error)=>console.log("",error))