const imgs = document.querySelectorAll('.header-slider ul img');
const prev_btn = document.querySelector('.control_prev');
const next_btn = document.querySelector('.control_next');

 let a = 0;

function changeSlide(){
    for(let i = 0; i < imgs.length; i++){
        imgs[i].style.display = 'none';
    }
    imgs[a].style.display = 'block';
}
changeSlide();

prev_btn.addEventListener('click', (e)=> {
     if(a > 0){
        a--;
     }
     else{
        a = imgs.length -1;
     }
     changeSlide();
})
next_btn.addEventListener('click', (e)=> {
    if(a < imgs.length -1){
        a++;
    }
    else{
        a = 0;
    }
    changeSlide();
})
const scrollContainer = document.querySelectorAll('.products');
for(const item of scrollContainer){
   item.addEventListener('wheel', (evt)=> {
      evt.preventDefault();
      item.scrollLeft += evt.deltaY;
   })
}

   const menuToggle = document.getElementById("menu-toggle");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    const closeBtn = document.getElementById("close-sidebar");

    menuToggle.addEventListener("click", () => {
        sidebar.classList.add("active");
        overlay.classList.add("active");
    });

    closeBtn.addEventListener("click", () => {
        sidebar.classList.remove("active");
        overlay.classList.remove("active");
    });

    overlay.addEventListener("click", () => {
        sidebar.classList.remove("active");
        overlay.classList.remove("active");
    });
 