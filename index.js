// =========================
// Part 1: Coding Questions
// =========================

// 1
let num = Number("123");
console.log(num + 7); // 130


// 2
let value = 0;

if (!value) {
    console.log("Invalid");
}


// 3
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        continue;
    }

    console.log(i);
}


// 4
let numbers = [1, 2, 3, 4, 5];

let evenNumbers = numbers.filter(function(num) {
    return num % 2 === 0;
});

console.log(evenNumbers);


// 5
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

let merged = [...arr1, ...arr2];

console.log(merged);


// 6
let day = 2;

switch (day) {
    case 1:
        console.log("Sunday");
        break;

    case 2:
        console.log("Monday");
        break;

    case 3:
        console.log("Tuesday");
        break;

    case 4:
        console.log("Wednesday");
        break;

    case 5:
        console.log("Thursday");
        break;

    case 6:
        console.log("Friday");
        break;

    case 7:
        console.log("Saturday");
        break;

    default:
        console.log("Invalid day");
}


// 7
let words = ["a", "ab", "abc"];

let lengths = words.map(function(word) {
    return word.length;
});

console.log(lengths);


// 8
function checkNumber(num) {
    if (num % 3 === 0 && num % 5 === 0) {
        return "Divisible by both";
    }

    return "Not divisible";
}

console.log(checkNumber(15));


// 9
const square = (num) => {
    return num * num;
};

console.log(square(5));


// 10
function personInfo(person) {
    let { name, age } = person;

    return `${name} is ${age} years old`;
}

console.log(personInfo({ name: "John", age: 25 }));


// 11
function sum(...numbers) {
    let total = 0;

    for (let num of numbers) {
        total += num;
    }

    return total;
}

console.log(sum(1, 2, 3, 4, 5));


// 12
function successMessage() {
    return new Promise(function(resolve) {

        setTimeout(function() {
            resolve("Success");
        }, 3000);

    });
}

successMessage().then(function(result) {
    console.log(result);
});


// 13
function largestNumber(arr) {
    return Math.max(...arr);
}

console.log(largestNumber([1, 3, 7, 2, 4]));


// 14
function getKeys(obj) {
    return Object.keys(obj);
}

console.log(getKeys({ name: "John", age: 30 }));


// 15
function splitWords(str) {
    return str.split(" ");
}

console.log(splitWords("The quick brown fox"));



// =========================
// Part 2: Essay Questions
// =========================


// 1)
// الفرق بين forEach و for...of

/*
forEach:
- بتشتغل على الـ arrays
- بتنفذ function على كل عنصر
- مينفعش نستخدم break أو continue جواها

مثال:
[1,2,3].forEach(function(num){
    console.log(num);
});

for...of:
- بتلف على العناصر مباشرة
- ينفع نستخدم break و continue
- بتشتغل مع arrays و strings وغيرهم

مثال:
for(let num of [1,2,3]){
    console.log(num);
}
*/


// 2)
// Hoisting و TDZ

/*
Hoisting:
يعني JavaScript بترفع تعريف المتغيرات والفانكشن فوق قبل التنفيذ.

مثال:
console.log(x);
var x = 5;

هيطبع undefined

TDZ (Temporal Dead Zone):
فترة بيكون فيها المتغير معمول له hoisting لكن مينفعش نستخدمه قبل التعريف بـ let أو const

مثال:
console.log(a);
let a = 10;

ده هيعمل error
*/


// 3)
// == و ===

/*
== :
بيقارن القيمة فقط وبيعمل type coercion

مثال:
5 == "5" // true

=== :
بيقارن القيمة ونوع البيانات مع بعض

مثال:
5 === "5" // false
*/


// 4)
// try-catch

/*
بنستخدم try-catch عشان نمسك الـ errors بدل ما البرنامج يقف.

مثال:

try {
    console.log(x);
}
catch(error){
    console.log("Error found");
}

مهم جدًا في async operations زي API requests.
*/


// 5)
// Type Conversion و Type Coercion

/*
Type Conversion:
تحويل النوع بشكل صريح بواسطة المبرمج

مثال:
Number("10") // 10

Type Coercion:
JavaScript بتحول النوع تلقائي

مثال:
"5" * 2 // 10
*/
// End of Assignment