// --------------Responsive logics ----------------

// sidemenu open/close
var sidemen = document.getElementById("sidemenu");
    function openmenu(){
        sidemen.style.right="0";
    }
    function closemenu(){
        sidemen.style.right="-200px";
    }



// about section tablinks
var tablinks = document.getElementsByClassName("tab-links");
var tabcontents = document.getElementsByClassName("tab-contents");
        
function opentab(tabname){
    for(tablink of tablinks){
        tablink.classList.remove("active-link");
    }
    for(tabcontent of tabcontents){
        tabcontent.classList.remove("active-tab");
    }
    event.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab");
}




// -----------Portfolio-Images logics --------------------- 

// index page social ic 
let social_ic = document.getElementsByClassName("si");
const social_ic_urls= [
    'images/icons/linkedin_black.png',
    'images/icons/github.png',
    'images/icons/gmail.png',
    ];

for (let i = 0; i < social_ic_urls.length; i++) {
    social_ic[i].style.backgroundImage = `url(${social_ic_urls[i]})`;
}


// skills selction Images 
const skills_ic = document.getElementsByClassName("circle");
const skills_ic_urls = [
    'images/icons/python.png',
    'images/icons/Django.png',
    'images/icons/github.png',
    'images/icons/database.png',
    'images/icons/settings.png',
]
for (let i = 0; i < skills_ic_urls.length; i++) {
    skills_ic[i].style.backgroundImage = `url(${skills_ic_urls[i]})`
}


const contact_ic = document.getElementsByClassName("contact-ic");
const contact_ic_urls = [
    'images/icons/gmail.png',
    'images/icons/phone.png',
]
for (let i = 0; i < contact_ic_urls.length; i++) {
    contact_ic[i].style.backgroundImage = `url(${contact_ic_urls[i]})`
}



// ---------------- onclick functions---------------

const linkedin = document.querySelector(".linkedin");
linkedin.addEventListener("click",function() {
    window.open("https://www.linkedin.com/in/princev1411/");
    console.log("linkedin");
});


const git = document.querySelector(".git");
git.addEventListener("click",function() {
    window.open("https://github.com/");
    console.log("git");
});


const gmail = document.querySelector(".gmail");
gmail.addEventListener("click",function() {
    window.open("https://www.linkedin.com/in/princev1411/");
    console.log("gmail");
});


const allButton = document.querySelectorAll("button");
allButton.forEach(function(btn){
    btn.addEventListener("click",function() {
        alert("button file not available \nAction perform successfully");
    });
});
