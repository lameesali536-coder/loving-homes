document.addEventListener("DOMContentLoaded", function(){

document.getElementById("bookingForm").addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let phone = document.getElementById("phone").value.trim();
let message = document.getElementById("message");

let emailValid = email.includes("@");
let phoneValid = /^[0-9]+$/.test(phone);

if(name === "" || !emailValid || !phoneValid){
message.style.color = "red";
message.innerText = "الرجاء إدخال بيانات صحيحة.";
return;
}

message.style.color = "green";
message.innerText = "تم تأكيد الحجز بنجاح!";

let audio = new Audio("https://www.soundjay.com/buttons/sounds/button-3.mp3");
audio.play();

});

});