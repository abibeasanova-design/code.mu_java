let elem1 = document.querySelector('#elem1');
console.log(elem1.getAttribute('value'));

let elem2 = document.querySelector('#elem2');
console.log(elem2.getAttribute('class'));

let elem3 = document.querySelector('#elem3');
elem3.setAttribute('value', 'text');

let elem4 = document.querySelector('#elem4');
elem4.setAttribute('class', 'valid');

let elem5 = document.querySelector('#elem5');
elem5.removeAttribute('value');

let elem6 = document.querySelector('#elem6');
console.log(elem6.hasAttribute('value'));

let elem7 = document.querySelector('#elem7');
elem7.addEventListener('click', function() {
    elem7.textContent += elem7.dataset.text;
});

let divsNum = document.querySelectorAll('div[data-num]');
for (let div of divsNum) {
    div.addEventListener('click', function() {
        div.textContent += div.dataset.num;
    });
}

let elem8 = document.querySelector('#elem8');
elem8.addEventListener('click', function() {
    let price = elem8.dataset.productPrice;
    let amount = elem8.dataset.productAmount;
    elem8.textContent += ' ' + (price * amount);
});

let container = document.createElement('div');
document.body.appendChild(container);

for (let i = 1; i <= 3; i++) {
    let p = document.createElement('p');
    p.textContent = 'Абзац ' + i;
    container.appendChild(p);
}

let paragraphs = container.querySelectorAll('p');
let index = 1;
for (let p of paragraphs) {
    p.setAttribute('data-num', index);
    index++;
}

let elem9 = document.querySelector('#elem9');
console.log(elem9.classList.length);

for (let cls of elem9.classList) {
    console.log(cls);
}

let elem10 = document.querySelector('#elem10');
elem10.classList.add('xxx');

let elem11 = document.querySelector('#elem11');
elem11.classList.remove('www', 'zzz');

let elem12 = document.querySelector('#elem12');
console.log(elem12.classList.contains('ggg'));

let elem13 = document.querySelector('#elem13');
elem13.classList.toggle('www');