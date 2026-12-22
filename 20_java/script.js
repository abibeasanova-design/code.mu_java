let elem1 = document.querySelector('#elem1');
let elem2 = document.querySelector('#elem2');
let elem3 = document.querySelector('#elem3');
console.log(elem1.textContent);
console.log(elem2.textContent);
console.log(elem3.textContent);

let blockFirstP = document.querySelector('#block p');
console.log(blockFirstP);

document.querySelector('#button1').addEventListener('click', function() {
    console.log(1);
});
document.querySelector('#button2').addEventListener('click', function() {
    console.log(2);
});
document.querySelector('#button3').addEventListener('click', function() {
    console.log(3);
});

let multiP = document.querySelectorAll('.p_multi');
for (let el of multiP) {
    el.addEventListener('click', function() { console.log('message'); });
}

let elem8 = document.querySelector('#elem_8');
elem8.addEventListener('click', function() { console.log('1'); });
elem8.addEventListener('click', function() { console.log('2'); });

document.querySelector('#btn_dblclick').addEventListener('dblclick', function() {
    console.log('Двойной клик!');
});
document.querySelector('#btn_mouseover').addEventListener('mouseover', function() {
    console.log('Наведение!');
});

document.querySelector('#btn_10_1').addEventListener('click', function() {
    console.log(document.querySelector('#elem_10_1').textContent);
});

document.querySelector('#btn_10_2').addEventListener('click', function() {
    document.querySelector('#elem_10_2').textContent = 'Новый текст';
});

document.querySelector('#btn_10_3').addEventListener('click', function() {
    let val1 = +document.querySelector('#num1').textContent;
    let val2 = +document.querySelector('#num2').textContent;
    console.log(val1 + val2);
});

document.querySelector('#btn_10_5').addEventListener('click', function() {
    let p = document.querySelector('#counter');
    p.textContent = +p.textContent + 1;
});

document.querySelector('#btn_11_1').addEventListener('click', function() {
    console.log(document.querySelector('#elem_11_1').innerHTML);
});

document.querySelector('#btn_11_2').addEventListener('click', function() {
    let p = document.querySelector('#elem_11_2');
    p.innerHTML = '<b>' + p.textContent + '</b>';
});

document.querySelector('#btn_12_1').addEventListener('click', function() {
    console.log(document.querySelector('#elem_12_1').type);
});

document.querySelector('#btn_12_2').addEventListener('click', function() {
    document.querySelector('#elem_12_2').type = 'submit';
});

document.querySelector('#btn_13_1').addEventListener('click', function() {
    document.querySelector('#input_13_1').value = 'Какой-то текст';
});

document.querySelector('#btn_13_2').addEventListener('click', function() {
    let inputVal = document.querySelector('#input_13_2').value;
    document.querySelector('#elem_13_2').textContent = inputVal;
});

document.querySelector('#btn_13_3').addEventListener('click', function() {
    let num = document.querySelector('#input_13_3_num1').value;
    document.querySelector('#input_13_3_num2').value = num * num;
});

let inp14_1 = document.querySelector('#input_14_1');
inp14_1.addEventListener('focus', function() { this.value = 1; });
inp14_1.addEventListener('blur', function() { this.value = 2; });

let inp14_2 = document.querySelector('#input_14_2');
inp14_2.addEventListener('blur', function() { 
    console.log(this.value * this.value); 
});

let inp14_3 = document.querySelector('#input_14_3');
inp14_3.addEventListener('focus', function() { this.value = ''; });

document.querySelector('#btn_15_1').addEventListener('click', function() {
    console.log(document.querySelector('#elem_15_1').className);
});

document.querySelector('#btn_15_3').addEventListener('click', function() {
    let classes = document.querySelector('#elem_15_3').className;
    console.log(classes.split(' '));
});

console.log(document.querySelector('#image_16').src);

let inp18 = document.querySelector('#input_18_1');
inp18.addEventListener('focus', function() { this.value = 1; });
inp18.addEventListener('blur', function() { this.value = 2; });

let btn18 = document.querySelector('#btn_18_2');
btn18.addEventListener('click', function() {
    this.value = +this.value + 1;
});

let elemsThis = document.querySelectorAll('.p_this');
for (let el of elemsThis) {
    el.addEventListener('click', function() {
        this.textContent = this.textContent + '!';
    });
}

document.querySelector('#btn_20_1').addEventListener('click', function() {
    let elems = document.querySelectorAll('.www');
    for (let el of elems) {
        el.textContent = 'text';
    }
});

document.querySelector('#btn_20_3').addEventListener('click', function() {
    let inputs = document.querySelectorAll('.num-input');
    let sum = 0;
    for (let input of inputs) {
        sum += +input.value;
    }
    document.querySelector('#elem_20_3').textContent = sum;
});

let lis25 = document.querySelectorAll('#list_25 li');
for (let li of lis25) {
    li.addEventListener('click', function func() {
        this.textContent = Number(this.textContent) + 1;
        this.removeEventListener('click', func);
    });
}

let lis27 = document.querySelectorAll('#list_27 li');
for (let li of lis27) {
    li.addEventListener('click', function func() {
        let val = Number(this.textContent);
        if (val < 10) {
            this.textContent = val + 1;
        } else {
            this.removeEventListener('click', func);
        }
    });
}

let lis28 = document.querySelectorAll('#list_28 li');
let sum28 = 0;
for (let li of lis28) {
    let year = Number(li.textContent);
    let sumDigits = 0;
    let temp = year;
    while (temp > 0) {
        sumDigits += temp % 10;
        temp = Math.floor(temp / 10);
    }
    if (sumDigits === 6) {
        sum28 += year;
    }
}
console.log(sum28);

let btn31 = document.querySelector('#btn_31');
let p31 = document.querySelector('#p31');
btn31.addEventListener('click', function() {
    p31.innerHTML = '<b>' + p31.innerHTML + '</b>';
});

let inp32 = document.querySelector('#inp_32');
inp32.addEventListener('blur', function() {
    document.querySelector('#p_32').textContent += this.value;
});

let inp34 = document.querySelector('#inp_34');
inp34.addEventListener('blur', function() {
    let str = this.value;
    let sum = 0;
    for (let i = 0; i < str.length; i++) {
        sum += Number(str[i]);
    }
    console.log(sum);
});

let inp35 = document.querySelector('#inp_35');
inp35.addEventListener('blur', function() {
    let arr = this.value.split(',');
    let sum = 0;
    for (let num of arr) {
        sum += Number(num);
    }
    console.log(sum / arr.length);
});

let inp36 = document.querySelector('#inp_36');
inp36.addEventListener('blur', function() {
    let parts = this.value.split(' ');
    document.querySelector('#inp_36_1').value = parts[0];
    document.querySelector('#inp_36_2').value = parts[1];
    document.querySelector('#inp_36_3').value = parts[2];
});

let inp37 = document.querySelector('#inp_37');
inp37.addEventListener('blur', function() {
    let parts = this.value.split(' ');
    for (let i = 0; i < parts.length; i++) {
        parts[i] = parts[i].charAt(0).toUpperCase() + parts[i].slice(1);
    }
    this.value = parts.join(' ');
});

let inp38 = document.querySelector('#inp_38');
inp38.addEventListener('blur', function() {
    let words = this.value.split(' ');
    console.log(words.length);
});