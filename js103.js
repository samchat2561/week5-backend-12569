//2.let,const (Block Scope)
if (true) {
    let a = "Hello Let";
    const b = "Hello Const";
    var c = "Hello Var";
    console.log(a); //ทำงานปกติ
    console.log(b); //ทำงานปกติ
}

function test() {
    let y = "Function Scope";
}

// console.log(a); //ERROR: a is not defines
// console.log(b); //ERROR: b is not defines
// console.log(y); //ReferenceError: y is not defined
console.log(c); //ทำงานปกติ