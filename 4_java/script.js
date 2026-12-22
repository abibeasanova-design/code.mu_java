let test1 = 10; 

if (test1 == 10) console.log("Переменная test равна 10");
if (test1 > 10) console.log("test больше 10");
if (test1 < 10) console.log("test меньше 10");
if (test1 >= 10) console.log("test больше или равна 10");
if (test1 <= 10) console.log("test меньше или равна 10");

let test2 = 10;

if (test2 != 10) {
    console.log("test не равна 10");
} else {
    console.log("test равна 10 (сработал else)");
}

let num1 = 15;
let num2 = 20;

if (num1 > num2) {
    console.log(`num1 (${num1}) больше num2 (${num2})`);
} else if (num1 < num2) {
    console.log(`num1 (${num1}) меньше num2 (${num2})`);
} else {
    console.log(`num1 и num2 равны`);
}

let val1 = 5;
let val2 = 5;
if (val1 === val2) {
    console.log("Значения переменных равны");
} else {
    console.log("Значения переменных не равны");
}

let strNum = '123';
let numNum = 123;
if (strNum == numNum) {
    console.log("Строка '123' равна числу 123 (нестрогое равенство)");
}

let str1 = 'Привет';
let str2 = 'Привет';
if (str1 == str2) {
    console.log("Строки равны");
} else {
    console.log("Строки не равны");
}

let numCheck = 3;
if (numCheck > 0 && numCheck < 5) {
    console.log("num больше 0 и меньше 5");
}

let numCheck2 = 15;
if (numCheck2 >= 10 && numCheck2 <= 20) {
    console.log("num больше или равно 10 и меньше или равно 20");
}

let n1 = 1;
let n2 = 5;
if (n1 <= 1 && n2 >= 3) {
    console.log("num1 <= 1 И num2 >= 3");
}

let orNum1 = -10;
let orNum2 = -10;
if (orNum1 >= 0 || orNum2 >= 0) {
    console.log("Сработало ИЛИ");
} else {
    console.log("ИЛИ не сработало (оба меньше 0)");
}

let invNum1 = 5;
let invNum2 = 15;

if (!(invNum1 >= 0 || invNum2 <= 10)) {
    console.log("Инвертированное условие истинно");
} else {
    console.log("Инвертированное условие ложно");
}

let boolTest = true;
if (boolTest) {
    console.log("boolTest равно true (сокращенная форма)");
}

if (!boolTest) {
    console.log("Это не выведется, так как boolTest = true");
} else {
    console.log("boolTest не равно false (сокращенная форма)");
}

let condition1 = true;
let condition2 = true;
if (condition1 && condition2) {
    console.log("Сложное условие И в сокращенной форме");
}

let braceTest = 10;
if (braceTest > 0) console.log("Число положительное (без скобок)");
else console.log("Число отрицательное или ноль (без скобок)");

let day = 15; 
if (day >= 1 && day <= 10) {
    console.log(`День ${day}: Первая декада`);
} else if (day >= 11 && day <= 20) {
    console.log(`День ${day}: Вторая декада`);
} else if (day >= 21 && day <= 31) {
    console.log(`День ${day}: Третья декада`);
} else {
    console.log(`Ошибка: Число ${day} не входит в интервал от 1 до 31`);
}

let nestedNum = 45; 
if (nestedNum >= 10 && nestedNum <= 99) {
    let firstDigit = Math.floor(nestedNum / 10);
    let secondDigit = nestedNum % 10;
    let sumDigits = firstDigit + secondDigit;
    
    console.log(`Число: ${nestedNum}, Сумма цифр: ${sumDigits}`);
    if (sumDigits <= 9) {
        console.log("Сумма цифр однозначна");
    } else {
        console.log("Сумма цифр двузначна");
    }
} else {
    console.log("Число не попадает в диапазон от 10 до 99");
}

let lang = 'ru'; 
switch (lang) {
    case 'ru':
        console.log('rus');
        break;
    case 'en':
        console.log('eng');
        break;
    case 'de':
        console.log('deu');
        break;
    default:
        console.log('language not supported');
}

let ternaryNum = 1;
let ternaryRes = (ternaryNum >= 0) ? '1' : '2';
console.log(`Результат тернарного оператора: ${ternaryRes}`);

let a1 = 2 * (3 - 1);
let b1 = 6 - 2;
console.log(`a === b? Ответ: ${a1 == b1}`); 

let a2 = 5 * (7 - 4);
let b2 = 1 + 2 + 7;
console.log(`a > b? Ответ: ${a2 > b2}`); 

let a3 = 2 ** 4;
let b3 = 4 ** 2;
console.log(`a != b? Ответ: ${a3 != b3}`); 

let isAdult = confirm("Вам уже есть 18 лет?");
if (isAdult) {
    console.log("Вывод: Добро пожаловать! Доступ для взрослых разрешен.");
} else {
    console.log("Вывод: Доступ пользователю запрещен (вам нет 18).");
}

let age = 17;
let adult; 
if (age >= 18) {
    adult = true; 
} else {
    adult = false;
}
console.log(`Возраст: ${age}, Взрослый?: ${adult}`); 

let resVar = 1;
if (true) {
    resVar = 2; 
}
console.log(`Результат resVar: ${resVar}`); 

let minutes = 25; 

if (minutes >= 0 && minutes <= 19) {
    console.log("1 треть часа");
} else if (minutes >= 20 && minutes <= 39) {
    console.log("2 треть часа");
} else if (minutes >= 40 && minutes <= 59) {
    console.log("3 треть часа");
} else if (minutes === 60) {
    console.log("Ровно час (60 минут)");
}

let checkStr = '12345';
if (checkStr.length >= 3) {
    console.log("Длина строки равна или больше 3 символов");
}

let arr = [10, 20, 30];
if (arr.length === 3) {
    let sumArr = arr[0] + arr[1] + arr[2];
    console.log(`В массиве 3 элемента. Их сумма: ${sumArr}`);
}

let charStr = 'abcde';

if (charStr[0] === 'a') {
    console.log("Строка начинается на символ 'a'");
}

let lastChar = charStr[charStr.length - 1];
if (lastChar === 'e') {
    console.log("Строка заканчивается на 'e'");
}

let numToStr = 12345;

if (String(numToStr)[0] == 1) {
    console.log("Первая цифра числа равна 1");
}

let firstDigitStr = String(numToStr)[0];
if (firstDigitStr == 1 || firstDigitStr == 2) {
    console.log("Первая цифра числа равна 1 или 2");
}

let divA = 10;
let divB = 3;

if (divA % divB === 0) {
    console.log("Число делится нацело");
} else {
    console.log("Число делится с остатком. Остаток: " + (divA % divB));
}

let numEndZero = 120;
if (numEndZero % 10 === 0) {
    console.log("Последняя цифра числа равна нулю");
}

let evenNum = 14;
if (evenNum % 2 === 0) {
    console.log("Число четное");
} else {
    console.log("Число нечетное");
}

let divThree = 15;
if (divThree % 3 === 0) {
    console.log("Число делится на 3");
}

let errNum1 = '1';
let errNum2 = '2';

if (Number(errNum1) + Number(errNum2) === 3) {
    console.log("Ошибка 1 исправлена: Сумма чисел равна 3 (+++)");
} else {
    console.log("---");
}

if (Number(errNum1 + errNum2) === 12) { 
    console.log("Число 12");
}

let month = 5; 
if (month === 12 || month === 1 || month === 2) {
    console.log("Зима");
} else if (month >= 3 && month <= 5) {
    console.log("Весна");
} else if (month >= 6 && month <= 8) {
    console.log("Лето");
} else if (month >= 9 && month <= 11) {
    console.log("Осень");
} else {
    console.log("Неверный номер месяца");
}

let checkNum = 12345;
let firstChar = String(checkNum)[0];
if (firstChar === '1' || firstChar === '2' || firstChar === '3') {
    console.log("Первая цифра числа — это 1, 2 или 3");
}

let threeDigitNum = 456;
let d1 = Math.floor(threeDigitNum / 100); 
let d2 = Math.floor((threeDigitNum / 10) % 10); 
let d3 = threeDigitNum % 10; 
console.log(`Сумма цифр числа ${threeDigitNum} = ${d1 + d2 + d3}`);

let sixDigitNum = 123321;
let strSix = String(sixDigitNum);
if (strSix.length === 6) {
    let sum1 = Number(strSix[0]) + Number(strSix[1]) + Number(strSix[2]);
    let sum2 = Number(strSix[3]) + Number(strSix[4]) + Number(strSix[5]);
    
    if (sum1 === sum2) {
        console.log(`Суммы первых и последних трех цифр равны (${sum1} = ${sum2})`);
    } else {
        console.log("Суммы не равны");
    }
}