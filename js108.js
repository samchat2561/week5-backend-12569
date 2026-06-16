//1.Spread Operator
//ประกาศ Array เบื้องต้น
const fruit1 = ["Apple", "Banan"];
const fruit2 = ["Orange", "Grapes"];
const user = {name:"Gemini", role:"AI"};

//การแสดงผล
const allFruits = [...fruit1, ...fruit2, "Mango"];
const updateUser = {...user, active:true, name:"Bot"}

console.log(`All Fruits:${allFruits}`);
//ผลลัพธ์: All Fruits:Apple,Banana,Orange,Grapes,Mango
console.log(`Original User Object:`, user); //{ name: 'Gemini', role: 'AI' }
console.log(`Updated User Object:`, updateUser); //{ name: 'Bot', role: 'AI', active: true }


