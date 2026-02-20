(function(){ emailjs.init("YOUR_PUBLIC_KEY"); })();

let generatedOTP = "";

function sendOTP(){ let email = document.getElementById("email").value;

generatedOTP = Math.floor(100000 + Math.random()*900000);

let params = { to_email: email, otp_code: generatedOTP };

emailjs.send("YOUR_SERVICE_ID","YOUR_TEMPLATE_ID",params) .then(()=>{ document.getElementById("msg").innerHTML="OTP sent to email ✔"; }) .catch(()=>{ document.getElementById("msg").innerHTML="Error sending email ❌"; }); }

function resetPassword(){ let userOTP = document.getElementById("otp").value; let newpass = document.getElementById("newpass").value;

if(userOTP == generatedOTP){ localStorage.setItem("password", newpass); document.getElementById("msg").innerHTML="Password Reset Successful ✔"; setTimeout(()=>{window.location='login.html'},1500); }else{ document.getElementById("msg").innerHTML="Wrong OTP ❌"; } }