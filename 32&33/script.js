function setText(selector, text) {
    const el = document.querySelector(selector);
    if (el) el.textContent = text;
}

function setAttr(selector, attr, value) {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
}

setText('#elem1', 'text1');
setText('#elem2', 'text2');
setAttr('.selector-test', 'data-test', 'ok');

function setTextGroup(selector, text) {
    const elems = document.querySelectorAll(selector);
    for (const el of elems) {
        el.textContent = text;
    }
}

function appendTextGroup(selector, text) {
    const elems = document.querySelectorAll(selector);
    for (const el of elems) {
        el.textContent += text;
    }
}

setTextGroup('.elem', 'new');
appendTextGroup('.elem', '!');

function forEach(selector, func) {
    const elems = document.querySelectorAll(selector);
    for (let i = 0; i < elems.length; i++) {
        func(elems[i], i);
    }
}

forEach('.cb-elem', function(el) {
    el.textContent = el.textContent * el.textContent;
});

forEach('.idx-elem', function(el, index) {
    el.textContent = index + ' ' + el.textContent;
});

function setTextElement(el, text) {
    el.textContent = text;
}

function appendTextElement(el, text) {
    el.textContent += text;
}

function setValue(el, text) {
    el.value = text;
}

const paramEl1 = document.getElementById('param-elem1');
const paramEl2 = document.getElementById('param-elem2');
setTextElement(paramEl1, 'text1');
setTextElement(paramEl2, 'text2');

document.querySelectorAll('.append-elem').forEach(el => {
    appendTextElement(el, '!');
});

setValue(document.getElementById('value-input'), 'hello');

function appendTextElements(elements, text) {
    for (const el of elements) {
        el.textContent += text;
    }
}

function appendElement(ul, text) {
    const li = document.createElement('li');
    li.textContent = text;
    ul.appendChild(li);
}

const groupElems = document.querySelectorAll('.group-elem');
appendTextElements(groupElems, '!');

const groupUl = document.getElementById('group-ul');
const groupArr = ['item1', 'item2', 'item3'];
for (const item of groupArr) {
    appendElement(groupUl, item);
}

function createTable(rows, cols) {
    const table = document.createElement('table');
    for (let i = 0; i < rows; i++) {
        const tr = document.createElement('tr');
        for (let j = 0; j < cols; j++) {
            const td = document.createElement('td');
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    return table;
}

const tableParent1 = document.getElementById('table-parent-1');
tableParent1.appendChild(createTable(3, 4));

const tableParent2 = document.getElementById('table-parent-2');
const table2 = createTable(3, 4);
table2.style.color = 'red';
tableParent2.appendChild(table2);

const tableParent3 = document.getElementById('table-parent-3');
tableParent3.appendChild(createTable(2, 3));

function createTableByArr(arr) {
    const table = document.createElement('table');
    for (const row of arr) {
        const tr = document.createElement('tr');
        for (const cell of row) {
            const td = document.createElement('td');
            td.textContent = cell;
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    return table;
}

const tableParent4 = document.getElementById('table-parent-4');
const matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
tableParent4.appendChild(createTableByArr(matrix));

(function(btnSelector, inputSelectors) {
    const btn = document.querySelector(btnSelector);
    const inputs = inputSelectors.map(sel => document.querySelector(sel));
    btn.addEventListener('click', function() {
        let sum = 0;
        for (const input of inputs) {
            sum += Number(input.value);
        }
        console.log(sum);
    });
})('#sum-btn', ['#sum-input-1', '#sum-input-2', '#sum-input-3']);

const module1 = (function() {
    let str1 = 'переменная модуля';
    let str2 = 'переменная модуля';
    let str3 = 'переменная модуля';
    function func1() { return 'функция модуля 1'; }
    function func2() { return 'функция модуля 2'; }
    function func3() { return 'функция модуля 3'; }
    return { str1, func1, func2 };
})();

const module2 = (function() {
    let str1 = 'module variable';
    let str2 = 'module variable';
    let str3 = 'module variable';
    function func1() { return 'module function 1'; }
    function func2() { return 'module function 2'; }
    function func3() { return 'module function 3'; }
    function func4() { return 'module function 4'; }
    function func5() { return 'module function 5'; }
    return { str1, str2, func1, func2, func3, func4, func5 };
})();

const exportBtn1 = document.getElementById('export-btn-1');
const exportBtn2 = document.getElementById('export-btn-2');
const exportOut = document.getElementById('export-out');
exportBtn1.addEventListener('click', () => {
    exportOut.textContent = `${module1.str1} | ${module1.func1()} | ${module1.func2()}`;
});
exportBtn2.addEventListener('click', () => {
    exportOut.textContent = `${module2.str1} | ${module2.str2} | ${module2.func1()} | ${module2.func2()} | ${module2.func3()} | ${module2.func4()} | ${module2.func5()}`;
});

const mathModule = (function() {
    function sum(arr, pow) {
        let res = 0;
        for (const el of arr) {
            res += el ** pow;
        }
        return res;
    }
    function avg1(arr) { return sum(arr, 1) / arr.length; }
    function avg2(arr) { return sum(arr, 2) / arr.length; }
    function avg3(arr) { return sum(arr, 3) / arr.length; }
    return { avg1, avg2, avg3 };
})();

const underscoreLike = (function() {
    function first(arr) { return arr[0]; }
    function last(arr) { return arr[arr.length - 1]; }
    function sum(arr) { return arr.reduce((a, b) => a + b, 0); }
    function max(arr) { return Math.max(...arr); }
    function min(arr) { return Math.min(...arr); }
    return { first, last, sum, max, min };
})();

const mathBtn = document.getElementById('math-btn');
const mathOut = document.getElementById('math-out');
mathBtn.addEventListener('click', () => {
    const nums = [1, 2, 3, 4, 5];
    mathOut.textContent = `avg1: ${mathModule.avg1(nums)}, avg2: ${mathModule.avg2(nums)}, avg3: ${mathModule.avg3(nums)} | first: ${underscoreLike.first(nums)}, last: ${underscoreLike.last(nums)}, sum: ${underscoreLike.sum(nums)}, max: ${underscoreLike.max(nums)}, min: ${underscoreLike.min(nums)}`;
});