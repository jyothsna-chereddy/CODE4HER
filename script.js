// create default safe word
if(!localStorage.getItem("safeWord")){
    localStorage.setItem("safeWord","safe123");
}

const searchBar = document.getElementById("searchBar");
const sos = document.getElementById("sos");
const settingsTitle = document.getElementById("settingsTitle");
const confirmBox = document.getElementById("confirmBox");

/* SEARCH FUNCTION */

searchBar.addEventListener("input", function(){

let value = searchBar.value.toLowerCase();
let safeWord = localStorage.getItem("safeWord");

if(value === safeWord){
    confirmBox.classList.remove("hidden");
}

else if(value === "apps"){
    alert("Opening Apps Settings...");
}

else if(value === "display"){
    alert("Opening Display Settings...");
}

});


/* SECRET WAY TO CHANGE SAFE WORD */

settingsTitle.addEventListener("dblclick", function(){

let newWord = prompt("Enter new safe word");

if(newWord && newWord.length > 2){

localStorage.setItem("safeWord", newWord.toLowerCase());
alert("Safe word updated");

}

});


/* CONFIRMATION BUTTONS */

function activateSOS(){

confirmBox.classList.add("hidden");
sos.classList.remove("hidden");

}

function cancelSOS(){

confirmBox.classList.add("hidden");
searchBar.value = "";

}