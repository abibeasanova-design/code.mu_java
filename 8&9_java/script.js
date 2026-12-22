function printName() {
    console.log("Александр");
}

function sum1to100() {
    let sum = 0;
    for (let i = 1; i <= 100; i++) {
        sum += i;
    }
    console.log(sum);
}

function printCube(num) {
    console.log(num ** 3);
}

function checkSign(num) {
    if (num >= 0) {
        console.log('+++');
    } else {
        console.log('---');
    }
}

function sumThree(num1, num2, num3) {
    console.log(num1 + num2 + num3);
}

let param1 = 1;
let param2 = 2;
let param3 = 3;

function getCube(num) {
    return num ** 3;
}

function sqrt(num) {
    return Math.sqrt(num);
}

function round(num) {
    return num.toFixed(3);
}

function sumThreeReturn(num1, num2, num3) {
    return num1 + num2 + num3;
}

function sumToNum(num) {
    let sum = 0;
    for (let i = 1; i <= num; i++) {
        sum += i;
    }
    return sum; 
}

function divideUntilLessThan10(num) {
    let count = 0;
    while (num >= 10) {
        num = num / 2;
        count++;
    }
    return count;
}

function funcShort(num1, num2) {
    if (num1 > 0 && num2 > 0) {
        return num1 * num2;
    } else {
        return num1 - num2;
    }
}

function isAllEven(arr) {
    for (let elem of arr) {
        if (elem % 2 !== 0) {
            return false;
        }
    }
    return true;
}

function isAllDigitsOdd(num) {
    let str = String(num);
    for (let digit of str) {
        if (Number(digit) % 2 === 0) {
            return false;
        }
    }
    return true;
}

function hasAdjacentDuplicates(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] === arr[i + 1]) {
            return true;
        }
    }
    return false;
}

function isEqual(a, b) {
    return a === b;
}

function isNotEqual(a, b) {
    return a !== b;
}

function getAverage(arr) {
    let sum = 0;
    for (let elem of arr) {
        sum += elem;
    }
    return sum / arr.length;
}

function getRatio(arr1, arr2) {
    let sum1 = 0;
    for (let elem of arr1) {
        sum1 += elem;
    }
    
    let sum2 = 0;
    for (let elem of arr2) {
        sum2 += elem;
    }
    
    return sum1 / sum2;
}

function func1Fixed() {
    return 3;
}

function func2Fixed() {
    return 5;
}

function sumArrayFixed(arr) {
    let res = 0;
    for (let elem of arr) {
        res += elem;
    }
    return res;
}

function sumArrayAndLog(arr) {
    let res = 0;
    for (let elem of arr) {
        res += elem;
    }
    console.log(res);
}

function getDivisors(num) {
    let divisors = [];
    for (let i = 1; i <= num; i++) {
        if (num % i === 0) {
            divisors.push(i);
        }
    }
    return divisors;
}

function getCommonDivisors(num1, num2) {
    let common = [];
    let min = Math.min(num1, num2);
    for (let i = 1; i <= min; i++) {
        if (num1 % i === 0 && num2 % i === 0) {
            common.push(i);
        }
    }
    return common;
}

function sumOfDigits(num) {
    let str = String(num);
    let sum = 0;
    for (let digit of str) {
        sum += Number(digit);
    }
    return sum;
}

function getCurrentDay() {
    let days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    let date = new Date();
    return days[date.getDay()];
}

function getDayByDate(dateStr) {
    let days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    let date = new Date(dateStr);
    return days[date.getDay()];
}

function getDaysFromSeconds(seconds) {
    return Math.floor(seconds / (60 * 60 * 24));
}

function isLeapYear(year) {
    if (year % 400 === 0) return true;
    if (year % 100 === 0) return false;
    if (year % 4 === 0) return true;
    return false;
}

function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

console.log("--- Проверка работы функций ---");
printName();
sum1to100();
printCube(3);
checkSign(-5);
sumThree(1, 2, 3);
sumThree(param1, param2, param3);

let res1 = getCube(3);
console.log("Куб 3:", res1);

let res2 = round(sqrt(2));
console.log("Корень из 2 (округленный):", res2);

let res3 = sumThreeReturn(sqrt(2), sqrt(3), sqrt(4));
console.log("Сумма корней 2,3,4:", res3);

console.log("Сумма до 5 (исправленная):", sumToNum(5));
console.log("Итераций деления 50:", divideUntilLessThan10(50));
console.log("Умножение/вычитание:", funcShort(3, 4));
console.log("Все четные [2,4,6]?", isAllEven([2, 4, 6]));
console.log("Все цифры нечетные 135?", isAllDigitsOdd(135));
console.log("Есть дубликаты [1,2,2,3]?", hasAdjacentDuplicates([1, 2, 2, 3]));
console.log("a === b?", isEqual(5, 5));
console.log("a !== b?", isNotEqual(5, 6));
console.log("Среднее арифметическое:", getAverage([1, 2, 3, 4]));
console.log("Отношение сумм:", getRatio([1, 2], [3, 4]));
console.log("Исправленная сумма 1+5:", func1Fixed() + func2Fixed());
console.log("Исправленная сумма массива:", sumArrayFixed([1, 2, 3]));

console.log("Делители 12:", getDivisors(12));
console.log("Общие делители 12 и 18:", getCommonDivisors(12, 18));
console.log("Сумма цифр 1234:", sumOfDigits(1234));
console.log("Текущий день:", getCurrentDay());
console.log("День для 2023-10-25:", getDayByDate("2023-10-25"));
console.log("Суток в 172800 сек:", getDaysFromSeconds(172800));
console.log("2024 високосный?", isLeapYear(2024));
console.log("7 простое?", isPrime(7));