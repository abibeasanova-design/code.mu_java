let elem1 = document.querySelector('#task1-elem');
let btn1 = document.querySelector('#task1-btn');

btn1.addEventListener('click', function() {
    elem1.style.width = '100px';
    elem1.style.height = '100px';
    elem1.style.border = '1px solid black';
});

let elem2 = document.querySelector('#task2-elem');
let btn2 = document.querySelector('#task2-btn');

btn2.addEventListener('click', function() {
    elem2.style.fontSize = '20px';
    elem2.style.borderTop = '2px solid blue';
    elem2.style.backgroundColor = 'lightgray';
});

let items3 = document.querySelectorAll('#task3-list li');
let btn3 = document.querySelector('#task3-btn');

btn3.addEventListener('click', function() {
    for (let item of items3) {
        item.style.cssFloat = 'left';
    }
});

let elem4 = document.querySelector('#task4-elem');
let btnStrike = document.querySelector('#task4-btn-strike');
let btnBold = document.querySelector('#task4-btn-bold');
let btnRed = document.querySelector('#task4-btn-red');

btnStrike.addEventListener('click', function() {
    elem4.classList.toggle('strike');
});

btnBold.addEventListener('click', function() {
    elem4.classList.toggle('bold');
});

btnRed.addEventListener('click', function() {
    elem4.classList.toggle('red');
});

let btn6 = document.querySelector('#task6-btn');
let elem6 = document.querySelector('#task6-elem');

btn6.addEventListener('click', function() {
    elem6.classList.toggle('active');
});