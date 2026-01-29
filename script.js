const headers = document.getElementsByClassName('faq-contentHeader')

Array.from(headers).forEach( btns =>{
    btns.addEventListener('click', function(){
        const accordion = this.nextElementSibling;
        accordion.classList.toggle("active");
        const plus = this.querySelector('.plus');
        const minus = this.querySelector('.minus');
        if(accordion.style.maxHeight){
            accordion.style.maxHeight = null;
            plus.style.opacity = "1";
            minus.style.opacity = "0";
        }
        else{
            accordion.style.maxHeight = accordion.scrollHeight + "px" ;
            plus.style.opacity = "0";
            minus.style.opacity = "1";
        }
        
    })
});