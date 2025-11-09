let content = document.getElementById("content"); 
let popup = document.getElementById("popup");
function blurForPopup()
{
    console.log("hewo uwu");
    content.classList.add("blur-xs");
    popup.classList.remove("hidden");
    popup.classList.add("block");
}

setTimeout(() => {blurForPopup()}, 600);