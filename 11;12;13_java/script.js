function test1_1(func1, func2, func3) {
    console.log(func1() + func2() + func3());
}
test1_1(
    function() { return 1; },
    function() { return 2; },
    function() { return 3; }
);

function test2_1(func1, func2, func3) {
    return func1() + func2() + func3();
}
function func1() { return 1; }
function func2() { return 2; }
function func3() { return 3; }
console.log(test2_1(func1, func2, func3));

function test3_1(func) {
    console.log(func(3));
}
test3_1(function(num) {
    return num * num * num;
});

function test4_1(num, func1, func2) {
    return func1(num) + func2(num);
}
let result4_1 = test4_1(3, 
    function(num) { return num * num; },
    function(num) { return num * num * num; }
);
console.log(result4_1);

function test5_1(arr, func) {
    for (let i = 0; i < arr.length; i++) {
        arr[i] = func(arr[i]);
    }
    return arr;
}
let result5_1 = test5_1([1, 2, 3], function(num) {
    return num * num;
});
console.log(result5_1);

function func6_1(num1, num2) {
    function square(num) {
        return num * num;
    }
    function cube(num) {
        return num * num * num;
    }
    return square(num1) + cube(num2);
}
console.log(func6_1(2, 3));

function func1_8() {
    return function() {
        return 1;
    };
}
function func2_8() {
    return function() {
        return 2;
    };
}
console.log(func1_8()() + func2_8()());

function func9_1() {
    return function() {
        return function() {
            return function() {
                return function() {
                    return '!';
                };
            };
        };
    };
}
console.log(func9_1()()()()());

function func10_1(num1) {
    return function(num2) {
        return function(num3) {
            return function(num4) {
                return num1 + num2 + num3 + num4;
            };
        };
    };
}
console.log(func10_1(2)(3)(4)(5));

function func10_2(num1) {
    return function(num2) {
        return function(num3) {
            return function(num4) {
                return function(num5) {
                    return [num1, num2, num3, num4, num5];
                };
            };
        };
    };
}
console.log(func10_2(2)(3)(4)(5)(0));

function each(arr, callback) {
    let result = [];
    for (let elem of arr) {
        result.push(callback(elem));
    }
    return result;
}
console.log(each([1, 2, 3, 4, 5], function(num) { return num * 2; }));
console.log(each(['abc', 'def'], function(str) { return str.split('').reverse().join(''); }));
console.log(each([1, 2, 3, 4, 5], function(num) { return num ** 3; }));

function filter(arr, callback) {
    let res = [];
    for (let elem of arr) {
        if (callback(elem) === true) {
            res.push(elem);
        }
    }
    return res;
}
console.log(filter([1, 2, 3, 4, 5], elem => elem > 0));

let counter16_1 = (function() {
    let num = 0;
    return function() {
        console.log(num);
        num++;
    };
})();
counter16_1();
counter16_1();
counter16_1();

let counter16_2 = (function() {
    let num = 0;
    return function() {
        console.log(num);
        num++;
        if (num > 5) {
            num = 0;
        }
    };
})();
counter16_2();
counter16_2();
counter16_2();
counter16_2();
counter16_2();
counter16_2();
counter16_2();

(function() {
    return function() {
        return function() {
            console.log('!');
        };
    };
})()()();

(function() {
    return function(num1) {
        return function(num2) {
            console.log(num1 + num2);
        };
    };
})()(1)(2);

(function() {
    return function(num1) {
        return function(num2) {
            return function(num3) {
                console.log(num1 + num2 + num3);
            };
        };
    };
})()(1)(2)(3);

function createCounter() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}
let myCounter = createCounter();
console.log(myCounter());
console.log(myCounter());

function createDecrementer() {
    let num = 10;
    return function() {
        num--;
        console.log(num);
    };
}
let decrement = createDecrementer();
decrement();
decrement();