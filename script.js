const characters = [
  "Eleven","Mike","Dustin","Lucas","Will","Max",
  "Hopper","Joyce","Steve","Nancy","Robin",
  "Eddie","Vecna","Billy","Erica","Jonathan",
  "Dr. Brenner","Murray","Karen","Alexei",
  "Bob","Argyle","Suzie","Chrissy",
  "Fred","Patrick","Eden","Dmitri","Owens","Vickie"
];

let currentTurn = 1;
let secretCharacter = "";

const grid = document.getElementById("grid");

function loadCharacters() {
  grid.innerHTML = "";
  characters.forEach(name => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="https://via.placeholder.com/300x400?text=${name}">
      <p>${name}</p>
    `;
    card.onclick = () => card.classList.toggle("disabled");
    grid.appendChild(card);
  });
}

function startGame() {
  secretCharacter = characters[Math.floor(Math.random() * characters.length)];
  document.getElementById("secret").innerText =
    "🤫 Personaje secreto seleccionado";
}

function changeTurn() {
  currentTurn = currentTurn === 1 ? 2 : 1;
  document.getElementById("turn").innerText =
    `Turno: Jugador ${currentTurn}`;
}

loadCharacters();
