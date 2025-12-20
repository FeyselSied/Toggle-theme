
const button = document.querySelector('.btn');

button.addEventListener('click', function() {
    const body = document.querySelector('body');
    if (button.classList.contains('dark-theme')) {
        button.classList.remove('dark-theme');
        body.classList.remove('dark-theme');
    }
    else {
        button.classList.add('dark-theme');
        body.classList.add('dark-theme');
    }
})

