document.addEventListener("DOMContentLoaded", ()=> {
const form = document.getElementById("signupform");
form.addEventListener("submit", (e) => {
  e.preventDefault();

    const fullName = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

   if(password !== confirmPassword){
    alert("Password doesnt match.");
    return;
   }
    
   const user={
    name: fullName,
    email: email,
    password: password,
    bio: "",
    joined: new Date().tolocalDatestring() 
   };

   localStorage.setItem("quizUser", JSON.stringify(user));
   alert("signup successful");
   window.location.href = "login.html";
});
});