
const button = document.querySelector('.btn');
const body = document.querySelector('body');


button.addEventListener('click', function() {
    if (button.classList.contains('btn--dark')) {
        button.classList.remove('btn--dark');
        button.innerText = 'Light Mode';
        body.style.backgroundColor = 'white';
    }
    else {
        button.classList.add('btn--dark');
        button.innerText = 'Dark Mode'
        body.style.backgroundColor = 'black';

    }
}      
)