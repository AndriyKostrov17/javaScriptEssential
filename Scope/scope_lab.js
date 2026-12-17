// Global scope
var globalVar = "I'm a global variable";
let globalLet = "I'm also global, but scoped with let";
const globalConst = "I'm a global constant";

{
    // Block scope
    var blockVar = "I'm a block-scoped var";
    let blockLet = "I'm a block-scoped let";
    const blockConst = "I'm a block-scoped const";
}
// Global scope
console.log(globalVar);   // Output: "I'm a global variable"
console.log(globalLet);   // Output: "I'm also global, but scoped with let"
console.log(globalConst); // Output: "I'm a global constant"

// Block Scope
//console.log(blockVar);
//console.log(blockLet);

function show() {
    var functionVar = "I'm a block-scoped var";
    let functionLet = "I'm a block-scoped let";
    const functionConst = "I'm a block-scoped const";
}
show();

// console.log(functionVar); // Throws ReferenceError
// console.log(functionLet); // Throws ReferenceError
// console.log(functionConst); // Throws ReferenceError

{
    let taskLet = "Initial let";
    const taskConst = "Initial const";
    var taskVar = "Initial var";

    // Крок 2: спроба переприсвоїти всередині блоку {}
    taskLet = "Reassigned let inside block";
    console.log("Inside block taskLet:", taskLet);

    taskVar = "Reassigned var inside block";
    console.log("Inside block taskVar:", taskVar);

    // Розкоментуй рядок нижче, щоб перевірити помилку для const:
    // taskConst = "Reassigned const inside block";
}

// Крок 3: спроба переприсвоїти поза блоком {}
taskVar = "Reassigned var outside block";
console.log("Outside block taskVar:", taskVar);

taskLet = "Reassigned let outside block"; // Очікується ReferenceError
console.log("Outside block taskLet:", taskLet);

taskConst = "Reassigned const outside block"; // Очікується ReferenceError (якщо дійде черга)