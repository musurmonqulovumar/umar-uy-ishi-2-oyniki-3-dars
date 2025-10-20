let random_son = Math.floor(Math.random() * 80);

alert("Hozir  sizga random son chiqadi");
alert("Random raqam: " + random_son)
if (random_son % 2 == 0) {
  alert(`${random_son} - juft son`);
} else {
  alert(`${random_son} - toq son`);
}

let son2 = +prompt(" 10 sonni kiriting")
let son3 = +prompt("5 sonni kiritng")

alert(`${son2} -${son3} = ${son10+son5}
    Ayirma: ${son10-son5}
bulinma: ${son10/son5} 
    kupaytma: ${son10*son5} `)



