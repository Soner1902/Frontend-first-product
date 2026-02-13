const buttons = document.querySelectorAll('.duty-btn');
buttons.forEach(button => {
    button.addEventListener('click', () => {
        if (button.innerText === 'Yapılacak') {
            button.innerText = 'Tamamlandı';
            button.style.backgroundColor = '#4CAF50';

        }
        else {
            button.innerText = 'Yapılacak';
            button.style.backgroundColor = '#ff1100';

        }

    });
});
