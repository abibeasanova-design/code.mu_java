function func1() {
    return 'some string';
}

console.log(func1());

console.log(func1);

func1 = 123;
console.log(func1);

function testFunc() {
    return 3;
}

let func2 = testFunc;

console.log(testFunc() + func2());

let anonFunc1 = function() {
    return 1;
};

let anonFunc2 = function() {
    return 2;
};

console.log(anonFunc1() + anonFunc2());

console.log(funcDeclaration());
function funcDeclaration() {
    return 'Function Declaration works';
}

let funcExpression = function() {
    return 'Function Expression works'; //положенная в переменную
};

let funcA = function() { console.log('!') };
let funcB = function() {
    console.log('!')
};
function funcC() {
    console.log('!')
}

let arr = [
    function() { return 1; },
    function() { return 2; },
    function() { return 3; }
];

console.log(arr[2]());

let obj = {
    func1: function() { return 1; },
    func2: function() { return 2; },
    func3: function() { return 3; }
};
console.log(obj.func1() + obj.func2() + obj.func3());

for (let key in obj) {
    console.log(obj[key]());
}

let mathObj = {
    sum: function(arr) {
        let sum = 0;
        for (let num of arr) {
            sum += num;
        }
        return sum;
    },
    sumOfSquares: function(arr) {
        let sum = 0;
        for (let num of arr) {
            sum += num * num;
        }
        return sum;
    },
    sumOfCubes: function(arr) {
        let sum = 0;
        for (let num of arr) {
            sum += num * num * num;
        }
        return sum;
    }
};