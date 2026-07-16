const Players = {

    getAll() {
        return Storage.getPlayers();
    },

    create(name) {

        const player = {

            id: crypto.randomUUID(),

            name,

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

<h1>Jugadores</h1>

<p>Administra todos los participantes.</p>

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

<div>

<h3>${player.name}</h3>

<p>${player.score} puntos</p>

</div>

<div style="display:flex;gap:10px;">

<button
class="prediction-btn"
data-player="${player.id}">

Pronóstico

</button>

</div>

</div>

`).join("")

}

</div>

</div>

`;

}

document.addEventListener("click",(e)=>{

    if(e.target.classList.contains("prediction-btn")){

        const id=e.target.dataset.player;

        localStorage.setItem("current_player",id);

        App.currentView="predictions";

        App.render();

    }

});