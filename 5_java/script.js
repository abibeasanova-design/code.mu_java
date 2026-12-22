let arrOf = ['a', 'b', 'c', 'd', 'e'];
for (let elem of arrOf) {
    console.log(elem);
}

let objIn = {x: 1, y: 2, z: 3};
for (let key in objIn) {
    console.log(key);
}

let iW = 1;
while (iW <= 5) {
    console.log(iW);
    iW++;
}

for (let iF = 1; iF <= 5; iF++) {
    console.log(iF);
}

let arrF = ['a', 'b', 'c', 'd', 'e'];
for (let i = 1; i < arrF.length - 1; i++) {
    console.log(arrF[i]);
}

let arrCond = [2, 5, 9, 15, 1, 4];
for (let elem of arrCond) {
    if (elem > 3 && elem < 10) {
        console.log(elem);
    }
}

let sumN = 0;
for (let i = 2; i <= 10; i += 2) {
    sumN += i;
}
console.log(sumN);

let strS = '';
for (let i = 1; i <= 9; i++) {
    strS += i;
}
console.log(strS);

for (let i = 10; i <= 20; i++) {
    let str = String(i);
    console.log(str[0]);
}

let arrNoBrackets = [1, 2, 3];
for (let elem of arrNoBrackets) console.log(elem);

let arrBr = [1, 2, 0, 4, 5];
for (let elem of arrBr) {
    if (elem === 0) break;
    console.log(elem);
}

for (let i = 1; i <= 10; i++) {
    if (i % 2 !== 0) continue;
    console.log(i);
}

let resNest = '';
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        resNest += i;
    }
}
console.log(resNest);

let arrPush = [];
for (let i = 1; i <= 5; i++) {
    arrPush.push(i);
}
console.log(arrPush);

let arrMod = [1, 2, 3, 4, 5];
for (let i = 0; i < arrMod.length; i++) {
    arrMod[i] = arrMod[i] ** 2;
}
console.log(arrMod);

let arr1 = ['a', 'b', 'c'];
let arr2 = [1, 2, 3];
let objFromArr = {};
for (let i = 0; i < arr1.length; i++) {
    objFromArr[arr1[i]] = arr2[i];
}
console.log(objFromArr);

let objMod = {x: 1, y: 2, z: 3};
for (let key in objMod) {
    objMod[key] = objMod[key] + 1;
}
console.log(objMod);

let arrFlag = ['a', 'b', 'c'];
let flag = false;
for (let elem of arrFlag) {
    if (elem === 'c') {
        flag = true;
        break;
    }
}
if (flag) {
    console.log('+++');
} else {
    console.log('---');
}

for (let i = 0; i <= 5; i++) {
    console.log(i);
}

let iErr = 0;
while (iErr <= 5) {
    console.log(iErr);
    iErr++;
}

let arrFinal = [5, 12, 0, 8, -2, 15, 3];
for (let elem of arrFinal) {
    if (elem > 0 && elem < 10) {
        console.log(elem);
    }
}