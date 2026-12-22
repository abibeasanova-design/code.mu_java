let counter1 = 100;
const out1 = document.getElementById('timer-out-1');
const timerId1 = setInterval(() => {
    out1.textContent = counter1;
    counter1--;
    if (counter1 < 0) clearInterval(timerId1);
}, 1000);

const startBtn1 = document.getElementById('timer-start-1');
const out2 = document.getElementById('timer-out-2');
startBtn1.addEventListener('click', function () {
    let i = 100;
    const timerId = setInterval(() => {
        out2.textContent = i;
        i--;
        if (i < 0) clearInterval(timerId);
    }, 1000);
});

const startBtn2 = document.getElementById('timer-start-2');
const out3 = document.getElementById('timer-out-3');
startBtn2.addEventListener('click', function handler() {
    let i = 100;
    const timerId = setInterval(() => {
        out3.textContent = i;
        i--;
        if (i < 0) clearInterval(timerId);
    }, 1000);
    this.removeEventListener('click', handler);
});

let counter4 = 100;
const out4 = document.getElementById('timer-out-4');
let timerId4 = null;
document.getElementById('timer-start-3').addEventListener('click', () => {
    if (timerId4 !== null) return;
    timerId4 = setInterval(() => {
        out4.textContent = counter4;
        counter4--;
        if (counter4 < 0) {
            clearInterval(timerId4);
            timerId4 = null;
        }
    }, 1000);
});
document.getElementById('timer-stop-3').addEventListener('click', () => {
    if (timerId4 !== null) {
        clearInterval(timerId4);
        timerId4 = null;
    }
});

const start5 = document.getElementById('start');
const stop5 = document.getElementById('stop');
const out5 = document.getElementById('timer-out-5');
let timerId5 = null;
start5.addEventListener('click', function () {
    timerId5 = setInterval(function () {
        const date = new Date();
        out5.textContent = date.getMinutes() + ' ' + date.getSeconds();
    }, 1000);
});
stop5.addEventListener('click', function () {
    clearInterval(timerId5);
});

const domTimerInput1 = document.getElementById('dom-timer-input1');
const domTimerOut1 = document.getElementById('dom-timer-out1');
setInterval(() => {
    domTimerInput1.value = Number(domTimerInput1.value) + 1;
    domTimerOut1.textContent = domTimerInput1.value;
}, 1000);

const domTimerInput2 = document.getElementById('dom-timer-input2');
const domTimerOut2 = document.getElementById('dom-timer-out2');
setInterval(() => {
    domTimerInput2.value = Number(domTimerInput2.value) - 1;
    domTimerOut2.textContent = domTimerInput2.value;
}, 1000);

const domTimerInput3 = document.getElementById('dom-timer-input3');
const domTimerOut3 = document.getElementById('dom-timer-out3');
const domTimerId3 = setInterval(() => {
    domTimerInput3.value = Number(domTimerInput3.value) - 1;
    domTimerOut3.textContent = domTimerInput3.value;
    if (Number(domTimerInput3.value) <= 0) clearInterval(domTimerId3);
}, 1000);

const thisBtn = document.getElementById('this-btn');
const thisOut = document.getElementById('this-out');
thisBtn.addEventListener('click', function () {
    const self = this;
    setInterval(function () {
        self.value = Number(self.value) + 1;
        thisOut.textContent = self.value;
    }, 1000);
});

const practiceStart1 = document.getElementById('practice-start-1');
const practiceOut1 = document.getElementById('practice-out-1');
let practiceVal1 = 0;
practiceStart1.addEventListener('click', () => {
    setInterval(() => {
        practiceVal1++;
        practiceOut1.textContent = practiceVal1;
    }, 1000);
});

const practiceStart2 = document.getElementById('practice-start-2');
const practiceOut2 = document.getElementById('practice-out-2');
let practiceVal2 = 10;
practiceStart2.addEventListener('click', () => {
    const timerId = setInterval(() => {
        practiceVal2--;
        practiceOut2.textContent = practiceVal2;
        if (practiceVal2 <= 0) clearInterval(timerId);
    }, 1000);
});

const practiceInput3 = document.getElementById('practice-input-3');
const practiceOut3 = document.getElementById('practice-out-3');
setInterval(() => {
    const val = Number(practiceInput3.value);
    practiceOut3.textContent = val * val;
}, 1000);

const practiceInput4 = document.getElementById('practice-input-4');
const practiceOut4 = document.getElementById('practice-out-4');
practiceInput4.addEventListener('blur', function () {
    let current = Number(this.value);
    const timerId = setInterval(() => {
        practiceOut4.textContent = current;
        current--;
        if (current < 0) clearInterval(timerId);
    }, 1000);
});

const practiceInput5 = document.getElementById('practice-input-5');
const practiceStart5 = document.getElementById('practice-start-5');
const practiceOut5 = document.getElementById('practice-out-5');
practiceStart5.addEventListener('click', () => {
    let current = Number(practiceInput5.value);
    practiceOut5.textContent = current;
    const timerId = setInterval(() => {
        current--;
        practiceOut5.textContent = current;
        if (current <= 0) clearInterval(timerId);
    }, 1000);
});

const timeoutOut = document.getElementById('timeout-out');
setTimeout(() => {
    timeoutOut.textContent = 'Прошло 10 секунд после загрузки страницы';
}, 10000);

const recursionOut = document.getElementById('recursion-out');
let recursionCounter = 0;
function recursionTimer() {
    recursionOut.textContent = recursionCounter;
    recursionCounter++;
    setTimeout(recursionTimer, 1000);
}
recursionTimer();

const createOl = document.getElementById('create-ol');
const li1 = document.createElement('li');
li1.textContent = 'item';
createOl.appendChild(li1);

const createOl2 = document.getElementById('create-ol-2');
const createBtn2 = document.getElementById('create-btn-2');
createBtn2.addEventListener('click', () => {
    const li = document.createElement('li');
    li.textContent = 'item';
    createOl2.appendChild(li);
});

const createOl3 = document.getElementById('create-ol-3');
const createBtn3 = document.getElementById('create-btn-3');
createBtn3.addEventListener('click', () => {
    const li = document.createElement('li');
    li.textContent = 'item';
    li.addEventListener('click', function () {
        this.textContent += '!';
    });
    createOl3.appendChild(li);
});

const cycleUl = document.getElementById('cycle-ul');
for (let i = 1; i <= 10; i++) {
    const li = document.createElement('li');
    li.textContent = i;
    cycleUl.appendChild(li);
}

const inputsDiv = document.getElementById('inputs-div');
const inputsOut = document.getElementById('inputs-out');
for (let i = 1; i <= 5; i++) {
    const input = document.createElement('input');
    input.addEventListener('blur', function () {
        inputsOut.textContent = this.value;
    });
    inputsDiv.appendChild(input);
}

const removeUl = document.getElementById('remove-ul');
const removeLis = removeUl.querySelectorAll('li');
for (const li of removeLis) {
    li.addEventListener('click', function () {
        this.remove();
    });
}

const parentRemove = document.getElementById('parent');
const removeBtn = document.getElementById('remove-btn');
removeBtn.addEventListener('click', () => {
    const last = parentRemove.lastElementChild;
    if (last) last.remove();
});

const appendPrependUl = document.getElementById('append-prepend-ul');
const startLi = document.createElement('li');
startLi.textContent = 'start';
appendPrependUl.prepend(startLi);
const finishLi = document.createElement('li');
finishLi.textContent = 'finish';
appendPrependUl.append(finishLi);

const parentInsert = document.getElementById('parent-insert');
const elemInsert = document.getElementById('elem-insert');
const newLi = document.createElement('li');
newLi.textContent = 'new';
newLi.addEventListener('click', function () {
    this.textContent += '!';
});
parentInsert.insertBefore(newLi, elemInsert);

const elemAdj1 = document.getElementById('elem-adj-1');
const pBefore = document.createElement('p');
pBefore.textContent = '!!!';
elemAdj1.insertAdjacentElement('beforebegin', pBefore);

const elemAdj2 = document.getElementById('elem-adj-2');
const pAfter = document.createElement('p');
pAfter.textContent = '!!!';
elemAdj2.insertAdjacentElement('afterend', pAfter);

const elemAdj3 = document.getElementById('elem-adj-3');
const pStart = document.createElement('p');
pStart.textContent = '!!!';
elemAdj3.insertAdjacentElement('afterbegin', pStart);

const elemAdjHtml1 = document.getElementById('elem-adj-html-1');
elemAdjHtml1.insertAdjacentHTML('beforebegin', '<div class="www"><p>text</p><p>text</p><input></div>');

const cloneInput = document.getElementById('clone-input');
const cloneBtn = document.getElementById('clone-btn');
const cloneContainer = document.getElementById('clone-container');
cloneBtn.addEventListener('click', () => {
    const clone = cloneInput.cloneNode(true);
    cloneContainer.appendChild(clone);
});

const checkElem1 = document.getElementById('check-elem-1');
const checkElem2 = document.getElementById('check-elem-2');
const checkElem3Outer = document.getElementById('check-elem-3-outer');
const checkElem3Inner = document.getElementById('check-elem-3-inner');
const checkOut = document.getElementById('check-out');
const isWww = checkElem1.matches('.www');
const isP = checkElem2.matches('p');
const isContained = checkElem3Outer.contains(checkElem3Inner);
checkOut.textContent = `Класс www: ${isWww}, абзац: ${isP}, вложен: ${isContained}`;

const arrayParent = document.getElementById('array-parent');
const arr = [1, 2, 3, 4, 5];
for (const item of arr) {
    const p = document.createElement('p');
    p.textContent = item;
    p.addEventListener('click', function () {
        this.textContent = Number(this.textContent) + 1;
    });
    arrayParent.appendChild(p);
}

const practiceUl = document.getElementById('practice-ul');
const practiceArr = ['item1', 'item2', 'item3'];
for (const itemText of practiceArr) {
    const li = document.createElement('li');
    li.textContent = itemText;
    li.addEventListener('click', function () {
        console.log(this.textContent);
        if (!this.textContent.endsWith('!')) {
            this.textContent += '!';
        }
    });
    practiceUl.appendChild(li);
}

const table1 = document.getElementById('table-1');
for (let i = 0; i < 5; i++) {
    const tr = document.createElement('tr');
    for (let j = 0; j < 5; j++) {
        const td = document.createElement('td');
        tr.appendChild(td);
    }
    table1.appendChild(tr);
}

const table2 = document.getElementById('table-2');
let num = 1;
for (let i = 0; i < 5; i++) {
    const tr = document.createElement('tr');
    for (let j = 0; j < 5; j++) {
        const td = document.createElement('td');
        td.textContent = num++;
        tr.appendChild(td);
    }
    table2.appendChild(tr);
}

const table3 = document.getElementById('table-3');
let evenNum = 2;
for (let i = 0; i < 5; i++) {
    const tr = document.createElement('tr');
    for (let j = 0; j < 5; j++) {
        const td = document.createElement('td');
        td.textContent = evenNum;
        evenNum += 2;
        tr.appendChild(td);
    }
    table3.appendChild(tr);
}

const table4 = document.getElementById('table-4');
const matrixArr = [[1, 2, 3], [4, 5, 6], [7, 8, 9], [10, 11, 12]];
for (const row of matrixArr) {
    const tr = document.createElement('tr');
    for (const cell of row) {
        const td = document.createElement('td');
        td.textContent = cell;
        tr.appendChild(td);
    }
    table4.appendChild(tr);
}

const table5 = document.getElementById('table-5');
for (const row of matrixArr) {
    const tr = document.createElement('tr');
    for (const cell of row) {
        const td = document.createElement('td');
        td.textContent = cell * cell;
        tr.appendChild(td);
    }
    table5.appendChild(tr);
}

const table6 = document.getElementById('table-6');
const employees = [
    { name: 'employee1', age: 30, salary: 400 },
    { name: 'employee2', age: 31, salary: 500 },
    { name: 'employee3', age: 32, salary: 600 },
];
for (const emp of employees) {
    const tr = document.createElement('tr');
    const tdName = document.createElement('td');
    tdName.textContent = emp.name;
    const tdAge = document.createElement('td');
    tdAge.textContent = emp.age;
    tdAge.addEventListener('click', function () {
        this.textContent = Number(this.textContent) + 1;
    });
    const tdSalary = document.createElement('td');
    tdSalary.textContent = emp.salary;
    tdSalary.addEventListener('click', function () {
        this.textContent = Math.round(Number(this.textContent) * 1.1);
    });
    tr.appendChild(tdName);
    tr.appendChild(tdAge);
    tr.appendChild(tdSalary);
    table6.appendChild(tr);
}

const table7 = document.getElementById('table-7');
const addRowBtn = document.getElementById('add-row-btn');
addRowBtn.addEventListener('click', () => {
    const tr = document.createElement('tr');
    for (let i = 0; i < 3; i++) {
        const td = document.createElement('td');
        tr.appendChild(td);
    }
    table7.appendChild(tr);
});

const table8 = document.getElementById('table-8');
const addRowColBtn = document.getElementById('add-row-col-btn');
addRowColBtn.addEventListener('click', () => {
    const trs = table8.querySelectorAll('tr');
    for (const tr of trs) {
        const td = document.createElement('td');
        tr.appendChild(td);
    }
    const newTr = document.createElement('tr');
    const colsCount = trs[0] ? trs[0].children.length : 1;
    for (let i = 0; i < colsCount; i++) {
        const td = document.createElement('td');
        newTr.appendChild(td);
    }
    table8.appendChild(newTr);
});

const table9 = document.getElementById('table-9');
const doubleCellsBtn = document.getElementById('double-cells-btn');
doubleCellsBtn.addEventListener('click', () => {
    const tds = table9.querySelectorAll('td');
    for (const td of tds) {
        td.textContent = Number(td.textContent) * 2;
    }
});

const selfRemoveUl = document.getElementById('self-remove-ul');
const selfRemoveBtn = document.getElementById('self-remove-btn');
function attachSelfRemove(li) {
    li.addEventListener('click', function () {
        this.remove();
    });
}
selfRemoveUl.querySelectorAll('li').forEach(attachSelfRemove);
selfRemoveBtn.addEventListener('click', () => {
    const li = document.createElement('li');
    li.textContent = 'new';
    attachSelfRemove(li);
    selfRemoveUl.appendChild(li);
});

const removeLink = document.getElementById('remove-link');
const elemLinkRemove = document.getElementById('elem-link-remove');
removeLink.addEventListener('click', function (event) {
    event.preventDefault();
    elemLinkRemove.remove();
});

const linksRemoveUl = document.getElementById('links-remove-ul');
linksRemoveUl.querySelectorAll('li').forEach(li => {
    const a = document.createElement('a');
    a.href = '';
    a.textContent = 'remove';
    a.addEventListener('click', function (event) {
        event.preventDefault();
        li.remove();
    });
    li.appendChild(a);
});

const table10 = document.getElementById('table-10');
table10.querySelectorAll('tr').forEach(tr => {
    const td = document.createElement('td');
    const a = document.createElement('a');
    a.href = '';
    a.textContent = 'remove';
    a.addEventListener('click', function (event) {
        event.preventDefault();
        tr.remove();
    });
    td.appendChild(a);
    tr.appendChild(td);
});

const editElem = document.getElementById('edit-elem');
const editInput = document.getElementById('edit-input');
editInput.addEventListener('input', function () {
    editElem.textContent = this.value;
});

const editClickElem = document.getElementById('edit-click-elem');
editClickElem.addEventListener('click', function handler() {
    const input = document.createElement('input');
    input.value = this.textContent;
    this.textContent = '';
    this.appendChild(input);
    input.addEventListener('blur', () => {
        editClickElem.textContent = input.value;
        editClickElem.addEventListener('click', handler);
    });
    this.removeEventListener('click', handler);
});

document.querySelectorAll('#edit-group p').forEach(p => {
    p.addEventListener('click', function handler() {
        const input = document.createElement('input');
        input.value = this.textContent;
        this.textContent = '';
        this.appendChild(input);
        input.addEventListener('blur', () => {
            this.textContent = input.value;
            this.addEventListener('click', handler);
        });
        this.removeEventListener('click', handler);
    });
});

document.querySelectorAll('#edit-group-ul li').forEach(li => {
    li.addEventListener('click', function handler() {
        const input = document.createElement('input');
        input.value = this.textContent;
        this.textContent = '';
        this.appendChild(input);
        input.addEventListener('blur', () => {
            this.textContent = input.value;
            this.addEventListener('click', handler);
        });
        this.removeEventListener('click', handler);
    });
});

document.querySelectorAll('#table-11 td').forEach(td => {
    td.addEventListener('click', function handler() {
        const input = document.createElement('input');
        input.value = this.textContent;
        this.textContent = '';
        this.appendChild(input);
        input.addEventListener('blur', () => {
            this.textContent = input.value;
            this.addEventListener('click', handler);
        });
        this.removeEventListener('click', handler);
    });
});

document.querySelectorAll('#parent-span-edit p').forEach(p => {
    const span = p.querySelector('span');
    span.addEventListener('click', function handler() {
        const input = document.createElement('input');
        input.value = this.textContent;
        this.textContent = '';
        this.appendChild(input);
        input.addEventListener('blur', () => {
            this.textContent = input.value;
            this.addEventListener('click', handler);
        });
        this.removeEventListener('click', handler);
    });
    const a = document.createElement('a');
    a.href = '';
    a.textContent = 'remove';
    a.addEventListener('click', function (event) {
        event.preventDefault();
        p.remove();
    });
    p.appendChild(a);
});

document.querySelectorAll('#parent-span-edit-2 p').forEach(p => {
    const span = document.createElement('span');
    span.textContent = p.textContent;
    p.textContent = '';
    p.appendChild(span);
    span.addEventListener('click', function handler() {
        const input = document.createElement('input');
        input.value = this.textContent;
        this.textContent = '';
        this.appendChild(input);
        input.addEventListener('blur', () => {
            this.textContent = input.value;
            this.addEventListener('click', handler);
        });
        this.removeEventListener('click', handler);
    });
    const a = document.createElement('a');
    a.href = '';
    a.textContent = 'remove';
    a.addEventListener('click', function (event) {
        event.preventDefault();
        p.remove();
    });
    p.appendChild(a);
});

document.querySelectorAll('#strike-container p').forEach(p => {
    const a = document.createElement('a');
    a.href = '';
    a.textContent = 'зачеркнуть';
    a.addEventListener('click', function (event) {
        event.preventDefault();
        p.style.textDecoration = 'line-through';
        a.remove();
    });
    p.appendChild(a);
});

const table12 = document.getElementById('table-12');
table12.querySelectorAll('tr').forEach(tr => {
    const td = document.createElement('td');
    const a = document.createElement('a');
    a.href = '';
    a.textContent = 'green';
    a.addEventListener('click', function (event) {
        event.preventDefault();
        tr.classList.toggle('green-bg');
    });
    td.appendChild(a);
    tr.appendChild(td);
});

const toggleElem = document.getElementById('toggle-elem');
const toggleBtn = document.getElementById('toggle-btn');
toggleBtn.addEventListener('click', () => {
    toggleElem.classList.toggle('hidden');
});