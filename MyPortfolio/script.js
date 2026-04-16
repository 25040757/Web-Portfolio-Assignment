const section= document.querySelectorAll("section");
const navLinks= document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current="";
    
    section.forEach((section) => {
        const sectionTop= section.offsetTop - 100;
        if (window.scrollY >= sectionTop){
            current = section.getAttribute("id");
        };
       });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        };
    })
 });

 //typing animation
 const text= "Hi, I'm Chrishelda Lesetja";
 const typedText= document.getElementById("typed-text");
 let index= 0;

 function type(){
    if (index < text.length){
        typedText.textContent += text.charAt(index);
        index++;
        setTimeout(type, 80);
    }
 }
 
 type();