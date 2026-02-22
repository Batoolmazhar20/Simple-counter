var counter = 0;


function startCounter(){

document.getElementById("intro").style.display="none";
document.getElementById("main").style.display="block";

}


function increase (){
    counter++;
    document.getElementById("count").innerHTML= counter;
    document.getElementById("resetbtn").style.display = "block";
}
function decrease(){
    counter--;
    document.getElementById("count").innerHTML = counter;
    document.getElementById("resetbtn").style.display = "block";
}


function reset(){
    counter = 0
 document.getElementById("count").innerHTML = counter;
  document.getElementById("resetbtn").style.display = "none";
}


