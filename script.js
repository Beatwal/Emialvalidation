document.querySelector("form").addEventListener("submit",(e)=>{
    e.preventDefault()
    let email=document.querySelector("#email")
    let name=document.querySelector
    ("#password")
    let isVaild=true
const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
   console.log(regex.test(email.value))
 if(regex.test(email.value)===false){
    let error=document.querySelector(".error")
    error.style.display="initial"
    isVaild=false
 }
 else{
    let error=document.querySelector(".error")
    error.style.display="none"
    isVaild=true
 }
    const regexpassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
    console.log(regexpassword.test(name.value))
 if(regexpassword.test(name.value)===false){
       let errorp=document.querySelector("#passwordError")
    errorp.style.display="initial"
    console.log("hay i am still tiger")
    isVaild=false

 }
 else{
       let errorp=document.querySelector("#passwordError")
    errorp.style.display="none"
    console.log("hay i am still tiger")
    isVaild=true
 }
 if(isVaild){
    document.querySelector("#lasti").style.display="initial"
 }

    console.log(e.target)
})