// Працюємо з колекцією карток в trello. Метод splice()

//  ..................3)....................

const cards = ["card-1", "card-2", "card-3", "card-4", "card-5"];

const cardToRemove = "card-3";

const index = cards.indexOf(cardToRemove);
console.log("task-3, index:", index);

const deletedCard = cards.splice(2, 1);
console.log("task-3, deleted card:", cards);

// ..................4)......................

const lastCardToFind = cards[cards.length - 1];
console.log("task-4, last card to find:", lastCardToFind);

const lastCard = cards.indexOf(lastCardToFind);
console.log("task-4, last card:", lastCard);

const cardToInsert = "card-6";

const addedCard = cards.splice(4, 0, cardToInsert);
console.log("task-4, added card", cards);

//....................5)......................

const cardToUpdate = "card-4";

const cardToFindIndex = cards.indexOf(cardToUpdate);
console.log("task-5, card to find index:", cardToFindIndex);

const newCard = "new-card-4";

const updatedCard = cards.splice(2, 1, newCard);
console.log("task-5, updated card:", cards);
