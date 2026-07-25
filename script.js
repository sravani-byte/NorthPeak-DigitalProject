/* =========================================
   PAGE LOADER OPTIMIZATION
========================================= */


window.addEventListener("load",()=>{


    const loader=document.querySelector(".loader");


    if(loader){

        setTimeout(()=>{

            loader.remove();

        },800);

    }


});







/* =========================================
        MOBILE MENU
========================================= */


const menuIcon=document.getElementById("menuIcon");

const navLinks=document.getElementById("navLinks");


if(menuIcon && navLinks){


menuIcon.addEventListener("click",()=>{


    navLinks.classList.toggle("show");


});



document.querySelectorAll(".nav-links a")
.forEach(link=>{


    link.addEventListener("click",()=>{


        navLinks.classList.remove("show");


    });


});


}







/* =========================================
        DARK MODE
========================================= */


const themeBtn=document.getElementById("themeBtn");


if(themeBtn){



const savedTheme=localStorage.getItem("theme");


if(savedTheme==="dark"){

    document.body.classList.add("dark");

    themeBtn.textContent="☀️";

}





themeBtn.addEventListener("click",()=>{


    document.body.classList.toggle("dark");


    const darkMode=
    document.body.classList.contains("dark");



    themeBtn.textContent=
    darkMode ? "☀️":"🌙";



    localStorage.setItem(

        "theme",

        darkMode ? "dark":"light"

    );


});


}









/* =========================================
        FAQ ACCORDION
========================================= */


document.querySelectorAll(".faq-box")
.forEach(faq=>{


faq.addEventListener("toggle",()=>{


});


});









/* =========================================
        CONTACT FORM VALIDATION
========================================= */


const contactForm=
document.getElementById("contactForm");



if(contactForm){



contactForm.addEventListener("submit",(event)=>{


event.preventDefault();



const name=
document.getElementById("name").value.trim();


const email=
document.getElementById("email").value.trim();


const phone=
document.getElementById("phone").value.trim();


const service=
document.getElementById("service").value;


const message=
document.getElementById("message").value.trim();




const emailRegex=
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;





if(
name===""||
email===""||
phone===""||
message===""
){


alert("Please fill all required fields.");

return;


}





if(!emailRegex.test(email)){


alert("Please enter valid email.");

return;


}




if(service===""){


alert("Please select a service.");

return;


}




alert(

`Thank you ${name}! Your message has been submitted successfully.`

);



contactForm.reset();



});

}










/* =========================================
        ACTIVE NAVIGATION
========================================= */


const sections=
document.querySelectorAll("section");


const navItems=
document.querySelectorAll(".nav-links a");




const observer=
new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){



const id=
entry.target.getAttribute("id");



navItems.forEach(link=>{


link.classList.remove("active");



if(link.getAttribute("href")==="#"+id){


link.classList.add("active");


}


});


}


});


},{

threshold:0.5

});





sections.forEach(section=>{


observer.observe(section);


});









/* =========================================
        BACK TO TOP
========================================= */


const topBtn=
document.getElementById("topBtn");



if(topBtn){



window.addEventListener(
"scroll",
()=>{


if(window.scrollY>400){


topBtn.style.display="block";


}

else{


topBtn.style.display="none";


}



},
{
passive:true
}

);





topBtn.addEventListener("click",()=>{


window.scrollTo({

top:0,

behavior:"smooth"

});


});

}

