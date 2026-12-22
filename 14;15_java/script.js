function printArray(arr) {
    console.log(arr.shift());
    if (arr.length !== 0) {
        printArray(arr);
    }
}
printArray([1, 2, 3, 4, 5]);

function sumSquares(arr) {
    let sum = arr.shift() ** 2;
    if (arr.length !== 0) {
        sum += sumSquares(arr);
    }
    return sum;
}
console.log(sumSquares([1, 2, 3, 4, 5]));

function printPrimitives(obj) {
    for (let key in obj) {
        if (typeof obj[key] === 'object' && obj[key] !== null) {
            printPrimitives(obj[key]);
        } else {
            console.log(obj[key]);
        }
    }
}
printPrimitives({ a: 1, b: { c: 2, d: 3, e: 4 }, f: { g: 5, j: 6, k: { l: 7, m: { n: 8, o: 9 } } } });

function sumObject(obj) {
    let sum = 0;
    for (let key in obj) {
        if (typeof obj[key] === 'object' && obj[key] !== null) {
            sum += sumObject(obj[key]);
        } else {
            sum += obj[key];
        }
    }
    return sum;
}
console.log(sumObject({ a: 1, b: { c: 2, d: 3, e: 4 }, f: { g: 5, j: 6, k: { l: 7, m: { n: 8, o: 9 } } } }));

function concatStrings(arr) {
    let str = '';
    for (let elem of arr) {
        if (Array.isArray(elem)) {
            str += concatStrings(elem);
        } else {
            str += elem;
        }
    }
    return str;
}
console.log(concatStrings([['a', 'b', 'c', 'd'], ['e', 'f', 'g', ['j', 'k']]]));

function squareArray(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
            arr[i] = squareArray(arr[i]);
        } else {
            arr[i] = arr[i] ** 2;
        }
    }
    return arr;
}
console.log(squareArray([1, [2, 7, 8], [3, 4], [5, [6, 7]]]));

console.log([1, 4, 9].map(elem => Math.sqrt(elem)));
console.log(['a', 'b', 'c'].map(elem => elem + '!'));
console.log(['abc', 'def'].map(elem => elem.split('').reverse().join('')));
let arrMap4 = ['123', '456', '789'];
console.log(arrMap4.map(elem => elem.split('').map(Number)));
console.log([1, 2, 3].map((elem, index) => elem * index));

let sumForEach = 0;
[1, 2, 3, 4, 5].forEach(elem => sumForEach += elem ** 2);
console.log(sumForEach);

console.log([1, -2, 3, -4, 5].filter(elem => elem > 0));
console.log([1, -2, 3, -4, 5].filter(elem => elem < 0));
console.log([1, 5, 10, 15, -3].filter(elem => elem > 0 && elem < 10));
console.log(['abc', 'abcdef', 'ab'].filter(elem => elem.length > 5));
console.log([1, 2, 3, 10, 20].filter((elem, index) => elem * index < 30));
console.log([1, 2, [3, 4], 5, [6, 7]].filter(elem => !Array.isArray(elem)));

console.log([1, 2, 3].every(elem => elem > 0));
console.log([1, 2, 3, 10].every((elem, index) => elem * index < 30));

console.log([-1, -2, -3, 4].some(elem => elem > 0));
console.log([1, 2, 3, 10].some((elem, index) => elem * index > 30));