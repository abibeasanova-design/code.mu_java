//  1. Объект с днями недели 
let days = { 1: 'Понедельник', 2: 'Вторник', 3: 'Среда', 4: 'Четверг', 5: 'Пятница', 6: 'Суббота', 7: 'Воскресенье' };
console.log(days[1]);
console.log(days[2]);
console.log(days[3]);
console.log(days[4]);
console.log(days[5]);
console.log(days[6]);
console.log(days[7]);

//  2. Объект с месяцами 
let months = {
	1: 'Январь', 2: 'Февраль', 3: 'Март', 4: 'Апрель',
	5: 'Май', 6: 'Июнь', 7: 'Июль', 8: 'Август',
	9: 'Сентябрь', 10: 'Октябрь', 11: 'Ноябрь', 12: 'Декабрь'
};
console.log(months);

// 3. Объект user 
let user = { name: 'Иван', surname: 'Иванов', patronymic: 'Иванович' };
console.log(user.surname + ' ' + user.name + ' ' + user.patronymic);

//  4. Объект date
let date = { year: 2024, month: 5, day: 15 };
console.log(date.year + '-' + date.month + '-' + date.day);

//  6. Возвести в квадрат каждый элемент 
let obj6 = { x: 1, y: 2, z: 3 };
obj6.x = obj6.x ** 2;
obj6.y = obj6.y ** 2;
obj6.z = obj6.z ** 2;
console.log(obj6);

//  7. Пустой объект, заполнить значениями 
let obj7 = {};
obj7.a = 1;
obj7.b = 2;
obj7.c = 3;
console.log(obj7);

//  8. Неупорядоченность объектов 
let obj8 = { 7: 'a', 50: 'b', 23: 'c' };
console.log(obj8);

//  9. Массив ключей объекта 
let obj9 = { x: 1, y: 2, z: 3 };
let keys = Object.keys(obj9);
console.log(keys);

//  10. Длина объекта 
let obj10 = { x: 1, y: 2, z: 3 };
console.log(Object.keys(obj10).length);

//  11. Ключи из переменных 
let obj11 = { x: 1, y: 2, z: 3 };
let key11 = 'x';
console.log(obj11[key11]);

//  12. Исправление ошибки 
let obj12 = { x: 1, y: 2, z: 3 };
console.log(obj12['x']);

//  13. Исправление ошибки со свойством 
let obj13 = { x: 1, y: 2, z: 3 };
let prop = 'x';
console.log(obj13[prop]);

//  14. Вычисляемые свойства 
let key14 = 'x';
let obj14 = {
	[key14]: 1,
	y: 2,
	z: 3
};
console.log(obj14);

//  15. Оператор in 
let obj15 = { x: 1, y: 2, z: 3 };
console.log('x' in obj15); // true
console.log('w' in obj15); // false

//  16. Оператор delete 
let obj16 = { x: 1, y: 2, z: 3 };
delete obj16.x;
console.log('x' in obj16); // false

//  17. Константы с массивами 
const arr17 = ['a', 'b', 'c'];
arr17[1] = '!';
console.log(arr17); // ['a', '!', 'c']

//  18. Константы с массивами №2 
const arr18 = ['a', 'b', 'c'];
arr18 = [1, 2, 3]; // ошибка — нельзя переприсвоить константу
console.log(arr18);

//  19. Переписать через константы 
const arr19 = [1, 2, 3, 4, 5];
const res19 = arr19[1] + arr19[2];
console.log(res19);

//  20. Поиск ошибок 
// №1: нужно вывести элемент по ключу, ключ в кавычках
let obj20a = { x: 1, y: 2, z: 3 };
console.log(obj20a['x']);

// №2: ключ хранится в переменной key, нужно использовать квадратные скобки
let obj20b = { x: 1, y: 2, z: 3 };
let key20 = 'x';
console.log(obj20b[key20]);