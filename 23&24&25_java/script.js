const el1 = document.getElementById('task1-element');
el1.textContent = 'Это текст из getElementById';

const lis = document.getElementsByTagName('li');
for (const li of lis) {
    li.style.color = 'red';
}

const wwwElems = document.getElementsByClassName('www');
for (const el of wwwElems) {
    el.style.color = 'red';
}

const ul1 = document.getElementById('task4-element');
ul1.firstElementChild.style.color = 'red';

const ul2 = document.getElementById('task4-element2');
ul2.lastElementChild.style.color = 'red';

const ul3 = document.getElementById('task4-element3');
for (const li of ul3.children) {
    li.textContent += '!';
}

const el5 = document.getElementById('task5-element');
el5.parentElement.style.border = '2px solid red';

const el6_1 = document.getElementById('task6-element1');
const closestDiv = el6_1.closest('div');
closestDiv.style.border = '1px solid blue';

const el6_2 = document.getElementById('task6-element2');
const closestWww = el6_2.closest('.www');
closestWww.style.border = '1px solid green';

const el7_1 = document.getElementById('task7-element1');
el7_1.previousElementSibling.textContent += '!';

const el7_2 = document.getElementById('task7-element2');
el7_2.nextElementSibling.textContent += '!';

const el7_3 = document.getElementById('task7-element3');
el7_3.nextElementSibling.nextElementSibling.textContent += '!';

const parent = document.getElementById('parent');
const elems1 = parent.querySelectorAll('.www');
const elems2 = parent.querySelectorAll('.ggg');

console.log('www элементы:', elems1);
console.log('ggg элементы:', elems2);

const el9_1 = document.getElementById('task9-element');
console.log('lastChild:', el9_1.lastChild);
console.log('lastElementChild:', el9_1.lastElementChild);

const el9_2 = document.getElementById('task9-element2');
console.log('nextSibling:', el9_2.nextSibling);
console.log('nextElementSibling:', el9_2.nextElementSibling);

const el9_3 = document.getElementById('task9-element3');
console.log('previousSibling:', el9_3.previousSibling);
console.log('previousElementSibling:', el9_3.previousElementSibling);

const el10 = document.getElementById('task10-element');
for (const node of el10.childNodes) {
    console.log(node);
}

const el11 = document.getElementById('task11-element');
for (const node of el11.childNodes) {
    console.log(node.nodeName);
}

const el12 = document.getElementById('task12-element');
for (const node of el12.childNodes) {
    if (node.nodeType === 1 || node.nodeType === 3) {
        console.log(node);
    }
}

const el13_1 = document.getElementById('task13-1');
for (const node of el13_1.childNodes) {
    console.log(node.textContent);
}

const el13_2 = document.getElementById('task13-2');
for (const node of el13_2.childNodes) {
    if (node.nodeType === 3 || node.nodeType === 8) {
        console.log(node.textContent);
    }
}

const el13_3 = document.getElementById('task13-3');
for (const node of el13_3.childNodes) {
    if (node.nodeType === 1 || node.nodeType === 3) {
        console.log(node.textContent);
    }
}

const el13_4 = document.getElementById('task13-4');
for (const node of el13_4.childNodes) {
    if (node.nodeType === 1 || node.nodeType === 3 || node.nodeType === 8) {
        node.textContent += ` [type: ${node.nodeType}]`;
    }
}

const textarea = document.getElementById('task14-textarea');
const output14 = document.getElementById('task14-output');

textarea.addEventListener('blur', function() {
    output14.textContent = this.value;
});

const input15_1 = document.getElementById('task15-input1');
const btn15_1 = document.getElementById('task15-btn1');
btn15_1.addEventListener('click', () => {
    input15_1.disabled = true;
});

const input15_2 = document.getElementById('task15-input2');
const btn15_2_1 = document.getElementById('task15-btn2-1');
const btn15_2_2 = document.getElementById('task15-btn2-2');

btn15_2_1.addEventListener('click', () => input15_2.disabled = true);
btn15_2_2.addEventListener('click', () => input15_2.disabled = false);

const input15_3 = document.getElementById('task15-input3');
const btn15_3 = document.getElementById('task15-btn3');
const status15 = document.getElementById('task15-status');

btn15_3.addEventListener('click', () => {
    status15.textContent = input15_3.disabled ? 'Заблокирован' : 'Не заблокирован';
});

const checkbox16_1 = document.getElementById('task16-checkbox1');
const btn16_1 = document.getElementById('task16-btn1');
const btn16_2 = document.getElementById('task16-btn2');

btn16_1.addEventListener('click', () => checkbox16_1.checked = true);
btn16_2.addEventListener('click', () => checkbox16_1.checked = false);

const checkbox16_2 = document.getElementById('task16-checkbox2');
const btn16_3 = document.getElementById('task16-btn3');
const output16 = document.getElementById('task16-output');

btn16_3.addEventListener('click', () => {
    output16.textContent = checkbox16_2.checked ? 'привет' : 'пока';
});

const explanation17 = document.getElementById('task17-explanation');
explanation17.textContent = 'Код инвертирует значение свойства disabled: если было true, станет false, и наоборот.';

const checkbox17 = document.getElementById('task17-checkbox');
const btn17 = document.getElementById('task17-checkbox-btn');

btn17.addEventListener('click', () => {
    checkbox17.checked = !checkbox17.checked;
});

const elem17 = document.getElementById('task17-element');
const btn17_disabled = document.getElementById('task17-button');

btn17_disabled.addEventListener('click', () => {
    elem17.disabled = !elem17.disabled;
});

const radios18 = document.querySelectorAll('input[name="radio-group"]');
const btn18 = document.getElementById('task18-btn');
const output18 = document.getElementById('task18-output');

btn18.addEventListener('click', () => {
    let selectedValue = '';
    for (const radio of radios18) {
        if (radio.checked) {
            selectedValue = radio.value;
            break;
        }
    }
    output18.textContent = selectedValue ? `Выбрано: ${selectedValue}` : 'Ничего не выбрано';
});

const input19_1 = document.getElementById('task19-input1');
const output19_1 = document.getElementById('task19-output1');

input19_1.addEventListener('change', function() {
    output19_1.textContent = this.value;
});

const checkbox19 = document.getElementById('task19-checkbox');
const output19_2 = document.getElementById('task19-output2');

checkbox19.addEventListener('change', function() {
    output19_2.textContent = this.checked ? 'Отмечен' : 'Не отмечен';
});

const input19_2 = document.getElementById('task19-input2');
const output19_3 = document.getElementById('task19-output3');

input19_2.addEventListener('change', function() {
    if (this.value.length < 5) {
        this.style.borderColor = 'green';
    } else {
        this.style.borderColor = 'red';
    }
});

const input20_1 = document.getElementById('task20-input1');
const output20_1 = document.getElementById('task20-output1');

input20_1.addEventListener('input', function() {
    if (this.value.length >= 5) {
        output20_1.textContent = 'Достигнуто 5 символов!';
    } else {
        output20_1.textContent = '';
    }
});

const input20_2 = document.getElementById('task20-input2');
const output20_2 = document.getElementById('task20-output2');

input20_2.addEventListener('input', function() {
    const len = this.value.length;
    if (len <= 5) {
        output20_2.textContent = `Можно ввести еще: ${5 - len}`;
    } else {
        output20_2.textContent = `Превышено на: ${len - 5}`;
    }
});