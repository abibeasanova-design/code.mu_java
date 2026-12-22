let arr = [1, 2, 3, 4, 5];

function func(num1, num2, num3, num4, num5) {
    return num1 + num2 + num3 + num4 + num5;
}

let result = func(...arr);

console.log(result); // 15

arr = [1, 2, 3, 4, 5];
console.log(Math.min(...arr)); // 1

function average(...nums) {
    if (nums.length === 0) return 0; // защита от пустого вызова
    let sum = nums.reduce((acc, num) => acc + num, 0);
    return sum / nums.length;
}

console.log(average(1, 2, 3, 4, 5)); // 3
console.log(average(10, 20, 30));    // 20
console.log(average(2, 4));          // 3