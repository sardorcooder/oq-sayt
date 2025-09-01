
const element = document.getElementById("demo");

let images = ['uzb.png', 'ah.png'];  
let index = 0;  

setInterval(function() {
    const imgElement = document.createElement('img');
    imgElement.src = images[index];  
    element.innerHTML = ''; 
    element.appendChild(imgElement);  

    index = (index + 1) % images.length; 
}, 2000); 


const ob = document.querySelector('.ob')
const btn = document.querySelector('.u')
const sun = document.querySelector('.sun')
const body = document.querySelector('.body')





btn.addEventListener('click' , () => {
    if(ob.classList.contains('bow')){
        ob.classList.remove('bow')

    } else {
        ob.classList.add('bow')
    }
})
sun.addEventListener('click' , () => {
   
    if(sun.classList.contains('bb')){
    sun.className = 'fa-solid fa-sun sun'
    sun.classList.remove('bb')
    body.classList.remove('black')


    } else {
         sun.className = 'fa-solid fa-moon sun'
         sun.classList.add('bb')
         body.classList.add('black')
    }
})