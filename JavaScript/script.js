
const spinnerImg = document.querySelector('#loading');
const loadingClass = () =>{
  spinnerImg.classList.add('loaded');
};


window.addEventListener('load',loadingClass);