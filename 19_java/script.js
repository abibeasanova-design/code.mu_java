let date = new Date();
console.log("День:", date.getDate(), "Месяц:", date.getMonth(), "Год:", date.getFullYear());
console.log("День недели (номер):", date.getDay());

function addZero(num) {
    return num >= 0 && num <= 9 ? '0' + num : num;
}
console.log("Формат:", `${addZero(date.getDate())}.${addZero(date.getMonth()+1)}.${date.getFullYear()} ${addZero(date.getHours())}:${addZero(date.getMinutes())}:${addZero(date.getSeconds())}`);

let dateStr = '2025-12-31';
let [y, m, d] = dateStr.split('-');
console.log("Формат ДД/ММ/ГГГГ:", `${d}/${m}/${y}`);

let daysShort = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
let day = date.getDay();
console.log("День словом:", daysShort[day], "| Выходной?", day === 0 || day === 6, "| До воскресенья:", day === 0 ? 0 : 7 - day);

let months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
console.log("Месяц словом:", months[date.getMonth()]);

console.log("Timestamp 1 янв 2025:", new Date(2025, 0, 1).getTime());

let diffTs = new Date(2000, 0, 10) - new Date(1988, 2, 1);
console.log("Дней между 1988 и 2000:", Math.floor(diffTs / (1000 * 60 * 60 * 24)));

let diffObj = new Date(2010, 1, 15) - new Date(2000, 8, 1);
console.log("Разница в днях:", Math.floor(diffObj / 86400000), "| в месяцах:", Math.floor(diffObj / 2629746000), "| в годах:", Math.floor(diffObj / 31557600000));

let now = new Date();
let startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
console.log("Часов с начала дня:", ((now - startOfDay) / 3600000).toFixed(2));
console.log("Часов до конца дня:", ((new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) - now) / 3600000).toFixed(2));
console.log("Секунд с начала дня:", Math.floor((now - startOfDay) / 1000), "| Секунд до конца:", Math.floor((new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) - now) / 1000));

let yesterdayNoon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 12);
console.log("Часов с вчерашнего полудня:", ((now - yesterdayNoon) / 3600000).toFixed(2));

console.log("new Date(2018, 1, 35):", new Date(2018, 1, 35));
console.log("Последний день мая 2025:", new Date(2025, 5, 0).getDate(), "(", daysShort[new Date(2025, 5, 0).getDay()], ")");

function isLeap(year) {
    return new Date(year, 2, 0).getDate() === 29;
}
console.log("2024 високосный?", isLeap(2024), "| 2025 високосный?", isLeap(2025));
console.log("Текущий год високосный?", isLeap(now.getFullYear()));

let prevLeap = now.getFullYear() - 1;
while (!isLeap(prevLeap)) prevLeap--;
console.log("Предыдущий високосный:", prevLeap);

function checkDate(year, month, day) {
    let d = new Date(year, month, day);
    return d.getFullYear() === year && d.getMonth() === month && d.getDate() === day;
}
console.log("31.01.2025:", checkDate(2025, 0, 31), "| 32.01.2025:", checkDate(2025, 0, 32));

console.log("31 дек текущего года:", daysShort[new Date(now.getFullYear(), 11, 31).getDay()]);
console.log("31 дек следующего года:", daysShort[new Date(now.getFullYear() + 1, 11, 31).getDay()]);
console.log("День недели через год:", daysShort[new Date(now.getFullYear() + 1, now.getMonth(), now.getDate()).getDay()]);
console.log("День недели год назад:", daysShort[new Date(now.getFullYear() - 1, now.getMonth(), now.getDate()).getDay()]);
console.log("День недели месяц назад:", daysShort[new Date(now.getFullYear(), now.getMonth() - 1, now.getDate()).getDay()]);
console.log("Дней до НГ:", Math.ceil((new Date(now.getFullYear() + 1, 0, 1) - now) / 86400000));

let jan1 = new Date(now.getFullYear(), 0, 1);
let sep10 = new Date(now.getFullYear(), 8, 10);
console.log("Дней между 1 янв и 10 сент:", Math.floor((sep10 - jan1) / 86400000));

let curr20 = new Date(now.getFullYear(), now.getMonth(), 20);
let next10 = new Date(now.getFullYear(), now.getMonth() + 1, 10);
console.log("Дней между 20 текущего и 10 след:", Math.floor((next10 - curr20) / 86400000));

let countFirstSundays = 0;
for (let m = 0; m <= 11; m++) {
    if (new Date(now.getFullYear(), m, 1).getDay() === 0) countFirstSundays++;
}
console.log("Первых воскресений в этом году:", countFirstSundays);

let countJan1Weekend = 0;
for (let y = 2000; y <= now.getFullYear(); y++) {
    let d = new Date(y, 0, 1).getDay();
    if (d === 0 || d === 6) countJan1Weekend++;
}
console.log("1 января на выходных с 2000:", countJan1Weekend);

let countFri13 = 0;
for (let m = 0; m <= 11; m++) {
    if (new Date(now.getFullYear(), m, 13).getDay() === 5) countFri13++;
}
console.log("Пятниц 13-х в этом году:", countFri13);

console.log("'2020-11-30' > '2020-12-01':", '2020-11-30' > '2020-12-01');
console.log("'09-21' > '09-23':", '09-21' > '09-23');

let zodiacDate = '08-20';
if (zodiacDate >= '01-20' && zodiacDate <= '02-18') console.log('Водолей');
else if (zodiacDate >= '02-19' && zodiacDate <= '03-20') console.log('Рыбы');
else if (zodiacDate >= '03-21' && zodiacDate <= '04-19') console.log('Овен');
else if (zodiacDate >= '04-20' && zodiacDate <= '05-20') console.log('Телец');
else if (zodiacDate >= '05-21' && zodiacDate <= '06-20') console.log('Близнецы');
else if (zodiacDate >= '06-21' && zodiacDate <= '07-22') console.log('Рак');
else if (zodiacDate >= '07-23' && zodiacDate <= '08-22') console.log('Лев');
else if (zodiacDate >= '08-23' && zodiacDate <= '09-22') console.log('Дева');
else if (zodiacDate >= '09-23' && zodiacDate <= '10-22') console.log('Весы');
else if (zodiacDate >= '10-23' && zodiacDate <= '11-21') console.log('Скорпион');
else if (zodiacDate >= '11-22' && zodiacDate <= '12-21') console.log('Стрелец');
else console.log('Козерог');

let noon = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
console.log("Полдень уже прошел?", now > noon);

let midMonth = new Date(now.getFullYear(), now.getMonth(), 15);
console.log("Половина месяца прошла?", now > midMonth);

console.log("Год 3 месяца назад:", new Date(now.getFullYear(), now.getMonth() - 3, now.getDate()).getFullYear());
console.log("Последний день текущего месяца:", daysShort[new Date(now.getFullYear(), now.getMonth() + 1, 0).getDay()]);