const cookie = document.getElementById("cookie");
const counterDisplay = document.getElementById("counterDisplay");

cookie.addEventListener("click", function(){
    fetch("update.php")
    .then(res => res.text())  
    .then(data => counterDisplay.textContent = data);
})

