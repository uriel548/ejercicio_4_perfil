const btnMenu =
document.getElementById('btn-menu');
const enlaces =
document.getElementById('enlaces');

btnMenu.addEventListener('click', () =>{
    enlaces.classList.toggle('active');
});