//2.Referrence type of varibale in ES6
//เก็บค่าของตัวแปรไว้ใน Memory Address :Heap memory
//ใน Javascript ฟังก์ชั่นถือว่าเป็น Object ชนิดหนึ่ง (First-class citizens)
function greet() {
    return "Hello";
}

const sayHi = greet;
console.log(sayHi()); //ผลลัพธ์:"Hello"