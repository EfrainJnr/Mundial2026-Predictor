const Players = {

    getAll() {

        return Storage.getPlayers();

    },

    create(name) {

        const player = {

            id: crypto.randomUUID(),

            name: name,

            score: 0,

            createdAt: new Date().toLocaleDateString(),

            predictions: {}

        };

        Storage.addPlayer(player);

    }

};

function PlayersView(){

    const players = Players.getAll();

    return `

<div class="page">

<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:35px;">

<div>

<h1>

Jugadores

</h1>

<p>

Administra todos los participantes.

</p>

</div>

<button id="newPlayerBtn" onclick="openPlayerModal()">

+ Nuevo jugador

</button>

</div>

<div id="playersList">

${
players.length===0

?

`<p>No hay jugadores registrados.</p>`

:

players.map(player=>`

<div class="player-card">

<h3>${player.name}</h3>

<p>

${player.score} puntos

</p>

</div>

`).join("")

}

</div>

</div>

`;

}

function openPlayerModal(){

const modal=document.getElementById("modalContainer");

modal.classList.add("show");

modal.innerHTML=`

<div class="modal">

<h2>

Nuevo jugador

</h2>

<input
id="playerName"
type="text"
placeholder="Nombre del jugador">

<div class="modal-buttons">

<button
class="btn-secondary"
onclick="closePlayerModal()">

Cancelar

</button>

<button
class="btn-primary"
onclick="savePlayer()">

Guardar

</button>

</div>

</div>

`;

document.getElementById("playerName").focus();

}

function closePlayerModal(){

document
.getElementById("modalContainer")
.classList.remove("show");

}

function savePlayer(){

const input=document.getElementById("playerName");

const name=input.value.trim();

if(name===""){

input.focus();

return;

}

Players.create(name);

closePlayerModal();

Notifications.show("Jugador agregado.");

App.render();

}