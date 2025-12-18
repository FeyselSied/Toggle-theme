
const button = document.querySelector('.btn');

button.addEventListener('click', function() {
    document.querySelector('body').style.backgroundColor = 'black';
    document.querySelector('.btn').style.backgroundColor = 'white';
    document.querySelector('.btn').style.Color = 'black';
    document.querySelector('.btn').innerText = 'In Dark Mode';
})