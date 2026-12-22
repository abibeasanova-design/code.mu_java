"use strict";

// --- Первая программа ---
alert('Привет, мир!');

// --- Переменные ---
let num = 123;
alert(num);

let a1 = 1, b1 = 2, c1 = 3;
alert(a1 + ',' + b1 + ',' + c1);

let a2, b2, c2;
a2 = 1; b2 = 2; c2 = 3;
alert(a2 + ',' + b2 + ',' + c2);

let a;
a = 10; alert(a);
a = 20; alert(a);

// --- Математические операции ---
alert(1 + 2 + 3);
alert(10 + 2);
alert(10 - 2);
alert(10 * 2);
alert(10 / 2);
alert(10 + 5);
alert((10 - 5) + 7);

// --- Приоритет операций ---
alert(5 + 5 * 3);
alert(5 + 5 * 3 + 3);
alert(8 / 2 + 2);
alert(8 + 2 / 2);

// --- Равный приоритет ---
alert(8 / 2 * 2);
alert(8 * 4 / 2 / 2);

// --- Группирующие скобки ---
alert((2 + 3) * (2 + 3));
alert((2 + 3) * 2 + 3);
alert(2 * (2 + 4 * (3 + 1)));
alert(2 * 8 / 4);
alert((2 * 8) / 4);
alert(2 * (8 / 4));

// --- Дроби ---
alert(1.5 + 0.75);

// --- Отрицательные числа ---
alert(-100);
alert(-42);

// --- Остаток от деления ---
alert(13 % 5);

// --- Возведение в степень ---
alert(2 ** 10);
alert(3 * 2 ** 3);
alert((3 * 2) ** 3);
alert(3 * 2 ** (3 + 1));
alert(2 ** 3 * 3);
alert(3 * 2 ** 3 * 3);

// --- Строки ---
alert('Иван');
alert('Иванов');
alert('!!!');
alert('java' + 'script');
alert('hello' + ' ' + 'world');
alert('Привет, мир!'.length);

// --- Многострочные строки ---
alert(`a
b
c`);

// --- Специальные значения ---
let undef;
alert(undef);
alert(null);
alert(true);
alert(false);
alert('abc' * 'def');
alert(10 / 0);
alert(-10 / 0);

// --- Консоль ---
console.log(123);
console.log(456, 789, 101);
console.log(123);
console.log('123');
console.log(true);
console.log(false);
console.log(null);
console.log(undefined);
console.log(NaN);
console.log(Infinity);
console.log(-Infinity);

// --- Константы ---
const PI = 3.14;
alert(2 * PI * 5);

// --- Автоматическое преобразование ---
alert('5' + '2');
alert('5' + 2);
alert(5 + '2');
alert(5 + 2);
alert('5' * '2');
alert('5' - '2');
alert('5' / '2');
alert('5' % '2');
alert('5s' * '2');
alert('5s' + '2');
alert(-'5' + -'2');
alert('5' * 1 + '2' * 1);
alert('5' * '1' + '2' * '1');
alert('' + 3 + 1);

// --- Преобразование к числу ---
alert(Number('10') + Number('20'));
alert(Number('2') + Number('3'));
alert(2 + Number('3'));
alert('2' + Number('3'));

// --- Сокращённое преобразование к числу ---
alert(+'2' + +'3');

// --- Выделение чисел (parseInt, parseFloat) ---
alert(parseInt('5px') + parseInt('6px'));
alert(parseFloat('5.5px') + parseFloat('6.25px'));
alert(parseFloat('5.5px') + parseFloat('6.25px') + 'px');

// --- Преобразование к строке ---
alert(String(1) + String(2));

// --- Применение преобразования к строкам ---
alert(String(12345).length);
alert(String(12345).length + String(678).length);

// --- Преобразование логического типа ---
alert(true + 3);
alert(true + true);
alert(true - true);
alert(true + false);
alert('1' + true);
alert(String(true) + 1);
alert(String(true) + Number(true));

// --- Получение символов ---
alert('abcde'[0]);
alert('abcde'[2]);
alert('abcde'[4]);
alert('abcde'[4] + 'abcde'[3] + 'abcde'[2] + 'abcde'[1] + 'abcde'[0]);
alert('abcde'[2]);

// --- Последний символ строки ---
alert('abcde'[4]);
alert('abcde'[3]);
alert('abcde'[2]);

// --- Строки с цифрами ---
let strDs = '12345';
alert(Number(strDs[0]) + Number(strDs[1]) + Number(strDs[2]) + Number(strDs[3]) + Number(strDs[4]));

// --- Обращение к цифрам числа ---
let numSt1 = String(12345);
alert(Number(numSt1[0]) + Number(numSt1[1]) + Number(numSt1[2]) + Number(numSt1[3]) + Number(numSt1[4]));
let numSt2 = String(12345);
alert(numSt2[0] * numSt2[1] * numSt2[2] * numSt2[3] * numSt2[4]);
let numSt3 = String(12345);
alert(numSt3[4] + numSt3[3] + numSt3[2] + numSt3[1] + numSt3[0]);

// --- Сокращённые операции ---
let numOv = 47;
numOv += 7;
numOv -= 18;
numOv *= 10;
numOv /= 15;
alert(numOv);

// --- Инкремент и декремент ---
let numIc = 10;
numIc++;
numIc++;
numIc--;
alert(numIc);

// --- Префиксный и постфиксный тип ---
let numPpt1 = 3;
alert(++numPpt1);
let numPpt2 = 3;
alert(numPpt2++);
let numPpt3 = 3;
alert(--numPpt3);
let numPpt4 = 3;
alert(numPpt4--);

let numPpt5_1 = 3;
let numPpt5_2 = ++numPpt5_1;
alert(numPpt5_1);
alert(numPpt5_2);

let numPpt6_1 = 3;
let numPpt6_2 = numPpt6_1++;
alert(numPpt6_1);
alert(numPpt6_2);

let numPpt7_1 = 3;
let numPpt7_2 = --numPpt7_1;
alert(numPpt7_1);
alert(numPpt7_2);

let numPpt8_1 = 3;
let numPpt8_2 = numPpt8_1--;
alert(numPpt8_1);
alert(numPpt8_2);

let numPpt9_1 = 3;
numPpt9_1++;
let numPpt9_2 = numPpt9_1--;
alert(numPpt9_1++);
alert(--numPpt9_2);

// --- Неточные вычисления ---
alert(0.1 * 0.2);
alert(0.3 - 0.1);

// --- prompt ---
let age = prompt('Ваш возраст?');
alert('Ваш возраст: ' + age);

// --- Проблема с типами в prompt ---
let numPtp1 = Number(prompt('Введите первое число'));
let numPtp2 = Number(prompt('Введите второе число'));
alert(numPtp1 + numPtp2);

let side = Number(prompt('Введите сторону квадрата'));
alert('Площадь квадрата: ' + (side * side));

let pRect1 = Number(prompt('Введите первую сторону прямоугольника'));
let pRect2 = Number(prompt('Введите вторую сторону прямоугольника'));
alert('Периметр прямоугольника: ' + (2 * (pRect1 + pRect2)));

document.write('Привет, мир!<br>');
document.write('<i>Курсивный текст</i><br>');

let strDw = 'text';
document.write('<i>' + strDw + '</i><br>');

document.write('1<br>2<br>3<br>4<br>5<br>');

console.log('сумма: ' + (1 + 2));
console.log(1 + 2 + 3);

let mstNum3 = '123';
console.log(Number(mstNum3[0]) + Number(mstNum3[1]) + Number(mstNum3[2]));

console.log(String(123)[0]);

let mstA5 = 0;
console.log(++mstA5);

console.log(String(123).length);
console.log(24 * 60 * 60);
console.log(String(123).length);

let mstStr9 = String(123);
console.log(mstStr9[mstStr9.length - 1]);

console.log(String(123).length);

let mstStr11 = String(123);
console.log(mstStr11[mstStr11.length - 1]);

console.log(Number('123') + Number('456'));

alert(24 * 60 * 60);              // секунд в сутках
alert(30 * 24 * 60 * 60);         // секунд в 30 сутках
alert(365 * 24 * 60 * 60);        // секунд в году
alert(24 * 60);                   // минут в сутках
alert(365 * 24 * 60);             // минут в году
alert(1024 * 1024);               // байт в мегабайте
alert(1024 * 1024 * 1024);        // байт в гигабайте
alert(10 * 1024 * 1024 * 1024);   // байт в 10 гигабайтах
alert(1024 ** 4);                 // байт в терабайте
alert(1024 ** 3);                 // килобайт в терабайте

// Площадь круга
let r = 10;
alert(Math.PI * r ** 2);

// Площадь квадрата
let a2f = 5;
alert(a2f ** 2);

// Площадь прямоугольника
let a3f = 4, b3f = 6;
alert(a3f * b3f);

// Периметр прямоугольника
let a4f = 4, b4f = 6;
alert(2 * (a4f + b4f));

// Цельсий → Фаренгейт
let tc = 25;
alert(tc * 9 / 5 + 32);

// Фаренгейт → Цельсий
let tf = 77;
alert((tf - 32) * 5 / 9);