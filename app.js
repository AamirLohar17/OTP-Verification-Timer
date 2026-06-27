let otp = "";
let timeleft = 30;
let timer;

function getOtp() {
  otp = Math.floor(1000 + Math.random() * 9000).toString();

  alert("Your OTP is " + otp);

  timeleft = 30;

  document.getElementById("display").innerText = "";
  clearInterval(timer);

  timer = setInterval(() => {
    document.getElementById("timer").innerText =
      `OTP expires in ${timeleft} seconds`;
    timeleft--;

    if (timeleft < 0) {
      clearInterval(timer);
      otp = "";
      document.getElementById("timer").innerText = "Otp Expired";
   }
  }, 1000);
}

function checkOtp(){
    const enteredOtp = document.getElementById("otp").value;

    if(otp === ""){
        document.getElementById("display").innerText = "OTP has expired, generate new OTP";
    }else if( enteredOtp === otp){
        document.getElementById("display").innerText = "✅ OTP Verified Successfully";
        clearInterval(timer);
   }else{
    document.getElementById("display").innerText = "Invalid OTP!";
   }

}