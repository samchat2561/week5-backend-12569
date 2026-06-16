//2.Referrence type of varibale in ES6
//เก็บค่าของตัวแปรไว้ใน Memory Address 
const user = { name: "Gemini", age: 25 }; //Object
const admin = user; // การคัดลอก Referrence
console.log(user.name); //Gemini

admin.name = "Bot";
console.log(user.name); //Bot
