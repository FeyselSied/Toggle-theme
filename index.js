
const button = document.querySelector('.btn');
const body = document.body;

button.addEventListener('click', () => { 
    body.classList.toggle('dark-theme');

    isDark = body.classList.contains('dark-theme');
    button.innerText = isDark ? 'Light Mode' : 'Dark Mode';
});

