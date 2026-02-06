const friends = ["Mango", "Poly", "Kiwi", "Ajax"];
let string = "";

// 👉 Спочатку через for

for (let i = 0; i <= friends.length - 1; i++) {
  string += friends[i];
  if (i < friends.length - 1) {
    string += ",";
  }
}

console.log("task-1,for:", string);

// 👉 Потім через join()

const joinedstring = friends.join(",");
console.log("task-1,join:", joinedstring);
