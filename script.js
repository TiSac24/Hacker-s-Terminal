alert("Malware Detected")
function delay(ms) {
     return new Promise(resolve => setTimeout(resolve, ms));
   }
async function initiated(){
     await delay(Math.ceil(Math.random()*7000))
     document.body.querySelector(".line1").innerHTML="Initializing Hacking"
     document.body.querySelector(".fl").style.opacity=1;

     await delay(Math.ceil(Math.random()*7000))
     document.body.querySelector(".line2").innerHTML="Reading Your Files"
     document.body.querySelector(".sl").style.opacity=1;

     await delay(Math.ceil(Math.random()*7000))
     document.body.querySelector(".line3").innerHTML="Password Files Detected"
     document.body.querySelector(".tl").style.opacity=1;

     await delay(Math.ceil(Math.random()*7000))
     document.body.querySelector(".line4").innerHTML="Sending all Passwords and Personal Files to the server"
     document.body.querySelector(".fol").style.opacity=1;
     
     await delay(Math.ceil(Math.random()*7000))
     document.body.querySelector(".line5").innerHTML="Cleaning Up"
     document.body.querySelector(".fil").style.opacity=1;
}

async function main(){
     await initiated()
}
async function alerts(){
     await main();
     setTimeout(() => {
          alert("Your PC is now hacked")
          document.body.style.backgroundColor="green"
          document.body.querySelector(".hacks").style.opacity=0;
     }, 1000);
   
}
alerts()