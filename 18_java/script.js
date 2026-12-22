let arr1 = ['John', 'Smit', 'development', 'programmer', 2000];
let [name1, surname1, department1, position1, salary1] = arr1;
console.log(name1, surname1, department1, position1, salary1);

function func2() {
    return ['John', 'Smit', 'development', 'programmer', 2000];
}
let [name2, surname2, department2, position2, salary2] = func2();
console.log(name2, surname2, department2, position2, salary2);

let arr3 = ['John', 'Smit', 'development', 'programmer', 2000];
let [, , department3, position3] = arr3;
console.log(department3, position3);

let arr5 = ['John', 'Smit', 'development', 'programmer', 2000];
let [name5, surname5, ...info5] = arr5;
console.log(name5, surname5, info5);

let arr6 = ['John', 'Smit', 'development', 'programmer'];
let [name6, surname6, department6, position6 = 'trainee'] = arr6;
console.log(name6, surname6, department6, position6);

let arr7 = [2025, 12, 31];
let [year7 = new Date().getFullYear(), month7 = new Date().getMonth() + 1, day7] = arr7;
console.log(year7, month7, day7);

let options8 = {
    color: 'red',
    width: 400,
    height: 500,
};
let {color: color8, width: width8, height: height8} = options8;
console.log(color8, width8, height8);

let options9 = {
    color: 'red',
    width: 400,
    height: 500,
};
let {color: c9, width: w9, height: h9} = options9;
console.log(c9, w9, h9);

let options10 = {
    width: 400,
    height: 500,
};
let {color: color10 = 'black', width: width10, height: height10} = options10;
console.log(color10, width10, height10);

let options11 = {
    width: 400,
    height: 500,
};
let {color: c11 = 'black', width: w11, height: h11} = options11;
console.log(c11, w11, h11);

function func12([name, surname, department, position, salary]) {
    console.log(name, surname, department, position, salary);
}
func12(['John', 'Smit', 'development', 'programmer', 2000]);

function func13([name, surname, ...info]) {
    console.log(name, surname, info);
}
func13(['John', 'Smit', 'development', 'programmer', 2000]);

function func14([name, surname, department, position = 'junior']) {
    console.log(name, surname, department, position);
}
func14(['John', 'Smit', 'development']);

function func15(department, [name, surname], [year, month, day]) {
    console.log(department, name, surname, year, month, day);
}
func15('development', ['John', 'Smit'], [2018, 12, 31]);

function func16({color, width, height}) {
    console.log(color, width, height);
}
func16({color: 'red', width: 400, height: 500});

function func17({width, height, color = 'black'}) {
    console.log(width, height, color);
}
func17({color: 'red', width: 400, height: 500});