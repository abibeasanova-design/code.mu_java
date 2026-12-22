let res = [];

let arr1 = [['a', 'b', 'c'], ['d', 'e', 'f'], ['g', 'h', 'i'], ['j', 'k', 'l']];
res.push(arr1[0][1], arr1[1][1], arr1[2][0], arr1[3][0]);

let arr2 = [[1, 2], [3, 4], [5, 6]];
res.push(arr2[0][0] + arr2[0][1] + arr2[1][0] + arr2[1][1] + arr2[2][0] + arr2[2][1]);

let arr3 = [[[1, 2], [3, 4]], [[5, 6], [7, 8]]];
let sum3 = 0;
for (let i = 0; i < arr3.length; i++) {
    for (let j = 0; j < arr3[i].length; j++) {
        for (let k = 0; k < arr3[i][j].length; k++) {
            sum3 += arr3[i][j][k];
        }
    }
}
res.push(sum3);

let arr4 = [[1, 2, 3], [4, 5, [6, 7]], [8, [9, 10]]];
res.push(arr4[0][0] + arr4[0][1] + arr4[0][2] + arr4[1][0] + arr4[1][1] + arr4[1][2][0] + arr4[1][2][1] + arr4[2][0] + arr4[2][1][0] + arr4[2][1][1]);

let arr5 = [[1, 2, 3], [4, 5], [6]];
let sum5 = 0;
for (let subArr of arr5) {
    for (let elem of subArr) {
        sum5 += elem;
    }
}
res.push(sum5);

let arr6 = [[[1, 2], [3, 4]], [[5, 6], [7, 8]]];
let sum6 = 0;
for (let i = 0; i < arr6.length; i++) {
    for (let j = 0; j < arr6[i].length; j++) {
        for (let k = 0; k < arr6[i][j].length; k++) {
            sum6 += arr6[i][j][k];
        }
    }
}
res.push(sum6);

let arr7 = [];
for (let i = 0; i < 5; i++) {
    arr7[i] = [];
    for (let j = 1; j <= 4; j++) {
        arr7[i].push(j);
    }
}

let arr8 = [];
for (let i = 0; i < 3; i++) {
    arr8[i] = [];
    for (let j = 0; j < 4; j++) {
        arr8[i].push('x');
    }
}

let arr9 = [];
for (let i = 0; i < 3; i++) {
    arr9[i] = [];
    for (let j = 1; j <= 5; j++) {
        arr9[i].push(j);
    }
}

let arr10 = [];
for (let i = 0; i < 3; i++) {
    arr10[i] = [];
    for (let j = 1; j <= 5; j++) {
        arr10[i].push(j);
    }
}

let arr11 = [];
let k1 = 1;
for (let i = 0; i < 4; i++) {
    arr11[i] = [];
    for (let j = 0; j < 2; j++) {
        arr11[i].push(k1++);
    }
}

let arr12 = [];
let k2 = 2;
for (let i = 0; i < 4; i++) {
    arr12[i] = [];
    for (let j = 0; j < 3; j++) {
        arr12[i].push(k2);
        k2 += 2;
    }
}

let obj1 = {
    key1: { key1: 1, key2: 2, key3: 3 },
    key2: { key1: 4, key2: 5, key3: 6 },
    key3: { key1: 7, key2: 8, key3: 9 }
};
res.push(obj1.key1.key1 + obj1.key1.key2 + obj1.key1.key3 + obj1.key2.key1 + obj1.key2.key2 + obj1.key2.key3 + obj1.key3.key1 + obj1.key3.key2 + obj1.key3.key3);

let obj2 = {
    1: { 1: 11, 2: 12, 3: 13 },
    2: { 1: 21, 2: 22, 3: 23 },
    3: { 1: 24, 2: 25, 3: 26 }
};
let sum14 = 0;
for (let key1 in obj2) {
    for (let key2 in obj2[key1]) {
        sum14 += obj2[key1][key2];
    }
}
res.push(sum14);

let students = {
    'group1': ['name11', 'name12', 'name13'],
    'group2': ['name21', 'name22', 'name23'],
    'group3': ['name31', 'name32', 'name33']
};
res.push(students.group3[0]);

let data = {
    1: ['data11', 'data12', 'data13'],
    2: ['data21', 'data22', 'data23'],
    3: ['data31', 'data32', 'data33'],
    4: ['data41', 'data42', 'data43']
};
for (let key in data) {
    for (let str of data[key]) {
        res.push(str);
    }
}

let employees = [
    { name: 'name1', salary: 300 },
    { name: 'name2', salary: 400 },
    { name: 'name3', salary: 500 }
];
for (let emp of employees) {
    res.push(`${emp.name} - ${emp.salary}`);
}

let affairs = {
    '2018': { '11': { '29': ['name111', 'name112', 'name113'], '30': ['name121', 'name122', 'name123'] } },
    '2019': { '12': { '29': ['name311', 'name312', 'name313'], '30': ['name321', 'name322', 'name323'] } }
};
let year = '2019', month = '12', day = '30';
res.push(affairs[year][month][day]);

employees.push({ name: 'name4', salary: 600, age: 35 });

let affairs2 = {
    '2019-12-28': ['data11', 'data12', 'data13'],
    '2019-12-29': ['data21', 'data22', 'data23'],
    '2019-12-30': ['data31', 'data32', 'data33']
};
affairs2['2019-12-29'].push('data24');
affairs2['2019-12-31'] = ['data41', 'data42'];

res.push(Math.pow(2, 10));
res.push(Math.sqrt(245));

let arr22 = [4, 2, 5, 19, 13, 0, 10];
let sumCubes = 0;
for (let num of arr22) {
    sumCubes += Math.pow(num, 3);
}
res.push(Math.sqrt(sumCubes));

res.push(Math.round(Math.sqrt(379)));
res.push(Math.sqrt(379).toFixed(1));
res.push(Math.sqrt(379).toFixed(2));

let sqrt587 = Math.sqrt(587);
let obj24 = {
    'floor': Math.floor(sqrt587),
    'ceil': Math.ceil(sqrt587)
};
res.push(obj24);

res.push(Math.min(4, -2, 5, 19, -130, 0, 10));
res.push(Math.max(4, -2, 5, 19, -130, 0, 10));

res.push(Math.floor(Math.random() * 100) + 1);

let arr27 = [];
for (let i = 0; i < 10; i++) {
    arr27.push(Math.floor(Math.random() * 100) + 1);
}

let a = 5, b = 10;
res.push(Math.abs(a - b));

let str29_1 = 'js'.toUpperCase();
let str29_2 = 'JS'.toLowerCase();
res.push(str29_1, str29_2);

let str30 = 'i study javascript';
res.push(str30.substr(2, 5));
res.push(str30.substring(2, 7));
res.push(str30.slice(-13, -8));
res.push(str30.substr(8));
res.push(str30.substring(8));
res.push(str30.slice(8));

let str31_1 = 'http://example.com';
let str31_2 = 'index.html';
res.push(str31_1.startsWith('http://'));
res.push(str31_2.endsWith('.html'));

let str32 = '1-2-3-4-5';
res.push(str32.replace(/-/g, '.'));

res.push('1-2-3-4-5'.split('-'));
res.push('12345'.split(''));
res.push([1, 2, 3, 4, 5].join('-'));

let arr34 = [1, 2, 3];
res.push(arr34.shift());
res.push(arr34.pop());

let arr35 = [1, 2, 3, 4, 5];
res.push(arr35.slice(0, 3));

let arr36_1 = [1, 2, 3, 4, 5];
arr36_1.splice(1, 2);
let arr36_2 = [1, 2, 3, 4, 5];
arr36_2.splice(1, 3);

let arr37 = [1, 2, 3, 4, 5];
res.push(arr37.includes(3));

let obj38 = { a: 1, b: 2, c: 3 };
res.push(Object.keys(obj38));

let num = 12345;
let arr39 = String(num).split('');
let sum39 = 0;
for (let digit of arr39) {
    sum39 += Number(digit);
}
res.push(sum39);

console.log(res);