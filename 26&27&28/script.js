const select1 = document.getElementById('task-select-1');
const btn1 = document.getElementById('task-select-btn-1');
const out1 = document.getElementById('task-select-out-1');
btn1.addEventListener('click', () => {
    out1.textContent = select1.value;
});

const yearsSelect = document.getElementById('task-select-years');
for (let year = 2020; year <= 2030; year++) {
    const opt = document.createElement('option');
    opt.value = year;
    opt.textContent = year;
    yearsSelect.appendChild(opt);
}
const outYears = document.getElementById('task-select-out-2');
yearsSelect.addEventListener('change', function() {
    const year = Number(this.value);
    const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    outYears.textContent = isLeap ? `${year} — високосный` : `${year} — не високосный`;
});

const monthsSelect = document.getElementById('task-select-months');
const currentMonth = new Date().getMonth();
monthsSelect.value = String(currentMonth);

const idxInput = document.getElementById('task-selindex-input');
const idxSelect = document.getElementById('task-selindex-select');
idxInput.addEventListener('blur', function() {
    const val = Number(this.value);
    if (val >= 0 && val < idxSelect.options.length) {
        idxSelect.selectedIndex = val;
    }
});

const weekSelect = document.getElementById('task-selindex-weekdays');
const dayIndex = (new Date().getDay() + 6) % 7;
weekSelect.selectedIndex = dayIndex;

const selArr = document.getElementById('task-selarr-select');
for (const option of selArr) {
    option.textContent += ` (${option.value})`;
}

const selOp = document.getElementById('task-selop-select');
for (const option of selOp) {
    option.textContent += option.selected ? '!' : '?';
}

const selSel = document.getElementById('task-selsel-select');
const btnSel = document.getElementById('task-selsel-btn');
btnSel.addEventListener('click', () => {
    selSel[selSel.options.length - 1].selected = true;
});

const eventBtn = document.getElementById('task-event-btn');
eventBtn.addEventListener('click', (event) => {
    console.log(event);
});

const coordsOut = document.getElementById('task-coords-out');
document.addEventListener('mousemove', (event) => {
    coordsOut.textContent = `X: ${event.clientX}, Y: ${event.clientY}`;
});

const eventTypeBtn = document.getElementById('task-eventtype-btn');
function eventTypeFunc(event) {
    if (event.type === 'click') {
        eventTypeBtn.style.color = 'green';
    } else if (event.type === 'dblclick') {
        eventTypeBtn.style.color = 'red';
    }
}
eventTypeBtn.addEventListener('click', eventTypeFunc);
eventTypeBtn.addEventListener('dblclick', eventTypeFunc);

const evUl = document.getElementById('task-ev-2-ul');
evUl.addEventListener('click', function(event) {
    if (event.target.tagName === 'LI') {
        event.target.textContent += '!';
    } else if (event.target.tagName === 'UL') {
        console.log('Клик по UL');
    }
});

const keyInput = document.getElementById('task-keycodes-input');
const keyOut = document.getElementById('task-keycodes-out');
keyInput.addEventListener('keydown', function(event) {
    keyOut.textContent = `Клавиша: ${event.key}, код: ${event.code}`;
    if (event.code === 'Enter') {
        document.getElementById('task-key-enter').textContent = event.code;
    }
    if (event.code === 'Backspace') {
        document.getElementById('task-key-backspace').textContent = event.code;
    }
});

const enterInput = document.getElementById('task-key-enter-input');
const enterOut = document.getElementById('task-key-enter-out');
enterInput.addEventListener('keydown', function(event) {
    if (event.code === 'Enter') {
        enterOut.textContent = this.value;
        this.value = '';
    }
});

const ev1Div = document.getElementById('task-ev-1');
ev1Div.addEventListener('click', function(event) {
    if (event.altKey) {
        this.style.color = 'red';
    }
});

const modUl = document.getElementById('task-mod-ul');
modUl.addEventListener('click', function(event) {
    if (event.target.tagName === 'LI') {
        if (event.ctrlKey) {
            event.target.textContent += '1';
        } else if (event.shiftKey) {
            event.target.textContent += '2';
        }
    }
});

const pdLink = document.getElementById('task-pd-link');
pdLink.addEventListener('click', function(event) {
    event.preventDefault();
    this.textContent += ` (${this.href})`;
});

const pdInput1 = document.getElementById('task-pd-input1');
const pdInput2 = document.getElementById('task-pd-input2');
const pdLink2 = document.getElementById('task-pd-link2');
const pdOut = document.getElementById('task-pd-out');
pdLink2.addEventListener('click', function(event) {
    event.preventDefault();
    const sum = Number(pdInput1.value) + Number(pdInput2.value);
    pdOut.textContent = sum;
});

const bubbleDiv = document.getElementById('task-bubble-div');
bubbleDiv.addEventListener('click', function(event) {
    console.log('Сработало на:', event.target.tagName);
    if (event.target.tagName === 'LI') {
        event.target.textContent += '!';
    }
});

const parentDiv = document.getElementById('parent');
const stopBtn = document.getElementById('btn-stop');
const blockDiv = document.getElementById('block');
stopBtn.addEventListener('click', function(event) {
    blockDiv.classList.add('active');
    event.stopPropagation();
});
parentDiv.addEventListener('click', function() {
    blockDiv.classList.remove('active');
});

const delegUl = document.getElementById('task-deleg-ul');
delegUl.addEventListener('click', function(event) {
    if (event.target.tagName === 'LI') {
        event.target.textContent += '!';
    }
});

const univUl = document.getElementById('task-univ-ul');
univUl.addEventListener('click', function(event) {
    const li = event.target.closest('li');
    if (li) {
        li.innerHTML += '!';
    }
});

const elemCtx = document.getElementById('elem-ctx');
const ctxOut1 = document.getElementById('ctx-out1');
elemCtx.addEventListener('blur', function parent() {
    ctxOut1.textContent = `parent: ${this.value}`;
    function child() {
        ctxOut1.textContent += ` | child: ${this.value}`;
    }
    child();
});

const elemCtxVar = document.getElementById('elem-ctx-var');
const ctxOut2 = document.getElementById('ctx-out2');
elemCtxVar.addEventListener('blur', function parent() {
    const self = this;
    function child() {
        const val = Number(self.value);
        ctxOut2.textContent = val * val;
    }
    child();
});

const elemCtxParam = document.getElementById('elem-ctx-param');
const ctxOut3 = document.getElementById('ctx-out3');
elemCtxParam.addEventListener('blur', function parent() {
    child(this);
    function child(param) {
        const val = Number(param.value);
        ctxOut3.textContent = val * val;
    }
});

const elemCtxArrow = document.getElementById('elem-ctx-arrow');
const ctxOut4 = document.getElementById('ctx-out4');
elemCtxArrow.addEventListener('blur', function parent() {
    const child = () => {
        const val = Number(this.value);
        ctxOut4.textContent = val * val;
    };
    child();
});

const elemCall = document.getElementById('elem-call');
const ctxOut5 = document.getElementById('ctx-out5');
function callFunc(surname, name) {
    ctxOut5.textContent = `${this.value}, ${surname} ${name}`;
}
callFunc.call(elemCall, 'John', 'Smit');

const elemBind = document.getElementById('elem-bind');
const ctxOut6 = document.getElementById('ctx-out6');
const ctxOut7 = document.getElementById('ctx-out7');
function bindFunc(name, surname) {
    return `${this.value}, ${name} ${surname}`;
}
const boundFunc = bindFunc.bind(elemBind);
ctxOut6.textContent = boundFunc('John', 'Smit');
ctxOut7.textContent = boundFunc('Eric', 'Luis');