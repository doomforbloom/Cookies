import Cookies from 'js-cookie'

let content = document.getElementById("content"); 
let popup = document.getElementById("popup");

if (Cookies.get("allowed") != "true") 
{
    console.log("hewo");
    setTimeout(() => 
        {
            content.classList.add("blur-[1px]");
            popup.classList.remove("hidden");
            popup.classList.add("block", "popup-animation");
        }, 800);
}

function viewContent()
{
    content.classList.remove("blur-[1px]");
    content.classList.add("blur-none");
    popup.classList.add("hidden");    
}

let allowCookiesBtn = document.getElementById("cookieBtn");
allowCookiesBtn.addEventListener("click", () => 
    {
        Cookies.set("allowed", "true");
        viewContent();
    });

let closeCookiePrompt = document.getElementById("close");
closeCookiePrompt.addEventListener("click", () => 
    {
        Cookies.set("allowed", "false");
        viewContent();
    });