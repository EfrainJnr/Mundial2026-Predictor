/*=========================================================
MUNDIAL 2026 PREDICTOR
Dashboard.js
=========================================================*/

const OfficialPlayer = {

    id: "__OFFICIAL__",

    name: "Resultado Oficial",

    score: 0,

    predictions: {}

};

(function(){

    const saved = localStorage.getItem("official_prediction");

    if(saved){

        OfficialPlayer.predictions = JSON.parse(saved);

    }

})();

function DashboardView(){

    return `

<div class="page">

<div class="welcome-card">

<h2>

Bienvenido 👋

</h2>

<p>

Sistema de comparación de pronósticos del Mundial FIFA 2026.

</p>

</div>

<div class="dashboard-grid">

<div class="dashboard-card">

<h3>

Jugadores

</h3>

<span>

${Players.getAll().length}

</span>

</div>

<div class="dashboard-card">

<h3>

Pronósticos

</h3>

<span>

${Players.getAll().length}

</span>

</div>

<div class="dashboard-card">

<h3>

Resultado Oficial

</h3>

<span>

Configurado

</span>

</div>

<div class="dashboard-card">

<h3>

Versión

</h3>

<span>

1.0

</span>

</div>

</div>

</div>

`;

}

function PlayersView(){

    const players = Players.getAll();

    return `

<div class="page">

<div class="page-header">

<div>

<h1>

Jugadores

</h1>

<p>

Administra los participantes.

</p>

</div>

<button id="newPlayerBtn">

+ Nuevo jugador

</button>

</div>

<div class="players-grid">

${

players.length===0

?

`

<div class="empty-card">

No hay jugadores registrados.

</div>

`

:

players.map(player=>`

<div class="player-card">

<div>

<h3>

${player.name}

</h3>

<p>

${player.score} puntos

</p>

</div>

<div class="player-actions">

<button

class="prediction-btn"

data-player="${player.id}"

>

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

function OfficialView(){

    if(!OfficialPlayer.predictions){

        OfficialPlayer.predictions={};

    }

    if(!OfficialPlayer.predictions.groups){

        OfficialPlayer.predictions.groups={};

    }

    return `

<div class="page">

<h1>

Resultado Oficial

</h1>

<p>

Ingresa las posiciones oficiales de cada grupo.

</p>

<div class="official-grid">

${renderPredictionGroups(OfficialPlayer)}

</div>

${renderQualifiedTeams(OfficialPlayer)}

<div style="margin-top:30px;text-align:right;">

<button id="saveOfficial">

💾 Guardar Resultado Oficial

</button>

</div>

</div>

`;

}

function PredictionView(){

    const id = localStorage.getItem("current_player");

    if(!id){

        return `

<div class="page">

<h1>

Pronósticos

</h1>

<p>

Selecciona primero un jugador.

</p>

</div>

`;

    }

    const player = Players.getAll().find(

        p=>p.id===id

    );

    if(!player){

        return `

<div class="page">

Jugador no encontrado.

</div>

`;

    }

    if(!player.predictions){

        player.predictions={};

    }

    if(!player.predictions.groups){

        player.predictions.groups={};

    }

    return `

<div class="page">

<h1>

Pronóstico

</h1>

<h2>

${player.name}

</h2>

<p>

${countCompletedGroups(player)}/12 grupos completos

</p>

<div class="official-grid">

${renderPredictionGroups(player)}

</div>

${renderQualifiedTeams(player)}

</div>

`;

}

function renderPredictionGroups(player){

    if(!player.predictions.groups){

        player.predictions.groups={};

    }

    let html="";

    Object.keys(GROUPS).forEach(group=>{

        if(!player.predictions.groups[group]){

            player.predictions.groups[group]={};

        }

        html+=`

<div class="official-group">

<div class="official-group-title">

Grupo ${group}

</div>

`;

        GROUPS[group].forEach(teamId=>{

            const team=getTeam(teamId);

            const value=

            player.predictions.groups[group][teamId]??"";

            html+=`

<div class="official-team">

<div class="official-team-name">

${team.name}

</div>

<select

class="prediction-select"

data-group="${group}"

data-team="${teamId}"

>

<option value="" ${value==""?"selected":""}>-</option>

<option value="1" ${value==1?"selected":""}>1°</option>

<option value="2" ${value==2?"selected":""}>2°</option>

<option value="3" ${value==3?"selected":""}>3°</option>

<option value="4" ${value==4?"selected":""}>4°</option>

</select>

</div>

`;

        });

        const completed=isGroupCompleted(player,group);

        html+=`

<div class="group-status ${completed?"ok":"pending"}">

${completed?"✅ Grupo completo":"⏳ Grupo incompleto"}

</div>

`;

        html+=`

</div>

`;

    });

    return html;

}

function isGroupCompleted(player,group){

    if(!player.predictions.groups[group]){

        return false;

    }

    const values=

    Object.values(

        player.predictions.groups[group]

    );

    return(

        values.length===4 &&

        values.includes(1) &&

        values.includes(2) &&

        values.includes(3) &&

        values.includes(4)

    );

}

function countCompletedGroups(player){

    let total=0;

    Object.keys(GROUPS).forEach(group=>{

        if(

            isGroupCompleted(player,group)

        ){

            total++;

        }

    });

    return total;

}

function getQualifiedTeams(player){

    const qualified=[];

    if(!player.predictions.groups){

        return qualified;

    }

    Object.keys(

        player.predictions.groups

    ).forEach(group=>{

        const positions=[];

        Object.keys(

            player.predictions.groups[group]

        ).forEach(teamId=>{

            positions.push({

                teamId:Number(teamId),

                position:Number(

                    player.predictions.groups[group][teamId]

                )

            });

        });

        positions.sort(

            (a,b)=>a.position-b.position

        );

        if(positions[0]?.position===1){

            qualified.push({

                group,

                position:1,

                team:getTeam(

                    positions[0].teamId

                )

            });

        }

        if(positions[1]?.position===2){

            qualified.push({

                group,

                position:2,

                team:getTeam(

                    positions[1].teamId

                )

            });

        }

    });

    return qualified;

}

function renderQualifiedTeams(player){

    const teams=

    getQualifiedTeams(player);

    if(teams.length===0){

        return "";

    }

    return `

<div class="qualified-card">

<h2>

Clasificados

</h2>

${teams.map(team=>`

<div class="qualified-team">

<div>

${team.team.name}

</div>

<div>

${team.position}°

Grupo ${team.group}

</div>

</div>

`).join("")}

</div>

`;

}

/*=========================================================
RANKING
=========================================================*/

function RankingView(){

    const players=[...Players.getAll()];

    players.sort((a,b)=>b.score-a.score);

    return `

<div class="page">

<div class="page-header">

<div>

<h1>

🏆 Clasificación

</h1>

<p>

Compara automáticamente todos los pronósticos.

</p>

</div>

<button id="calculateRanking">

Calcular puntuación

</button>

</div>

<div class="ranking-list">

${

players.length===0

?

`

<div class="empty-card">

No existen jugadores.

</div>

`

:

players.map((player,index)=>`

<div class="ranking-card">

<div class="ranking-position">

${index+1}

</div>

<div class="ranking-info">

<h3>

${player.name}

</h3>

<p>

${player.score} puntos

</p>

</div>

</div>

`).join("")

}

</div>

</div>

`;

}

function SettingsView(){

    return `

<div class="page">

<h1>

Configuración

</h1>

<p>

Aquí configuraremos el sistema de puntos.

</p>

</div>

`;

}

/*=========================================================
COMPARADOR
=========================================================*/

function getOrderedGroup(player,group){

    if(

        !player.predictions ||

        !player.predictions.groups ||

        !player.predictions.groups[group]

    ){

        return [];

    }

    const ordered=[];

    Object.keys(

        player.predictions.groups[group]

    ).forEach(teamId=>{

        ordered.push({

            teamId:Number(teamId),

            position:Number(

                player.predictions.groups[group][teamId]

            )

        });

    });

    ordered.sort(

        (a,b)=>a.position-b.position

    );

    return ordered;

}

function compareGroup(player,group){

    const official=

    getOrderedGroup(

        OfficialPlayer,

        group

    );

    const prediction=

    getOrderedGroup(

        player,

        group

    );

    let score=0;

    for(let i=0;i<4;i++){

        if(

            official[i] &&

            prediction[i] &&

            official[i].teamId===prediction[i].teamId

        ){

            score++;

        }

    }

    return score;

}

function calculatePlayerScore(player){

    let total=0;

    Object.keys(GROUPS).forEach(group=>{

        total+=compareGroup(

            player,

            group

        );

    });

    return total;

}

function calculateRanking(){

    const saved=

    localStorage.getItem(

        "official_prediction"

    );

    if(saved){

        OfficialPlayer.predictions=

        JSON.parse(saved);

    }

    const players=

    Players.getAll();

    players.forEach(player=>{

        player.score=

        calculatePlayerScore(player);

    });

    Storage.updatePlayers(players);

}

/*=========================================================
EVENTOS
=========================================================*/

document.addEventListener("click",(e)=>{

    if(e.target.id==="newPlayerBtn"){

        openPlayerModal();

        return;

    }

    if(e.target.classList.contains("prediction-btn")){

        localStorage.setItem(

            "current_player",

            e.target.dataset.player

        );

        App.currentView="predictions";

        App.render();

        return;

    }

    if(e.target.id==="saveOfficial"){

        localStorage.setItem(

            "official_prediction",

            JSON.stringify(

                OfficialPlayer.predictions

            )

        );

        alert("Resultado Oficial guardado correctamente.");

        return;

    }

    if(e.target.id==="calculateRanking"){

        calculateRanking();

        App.render();

        return;

    }

});

document.addEventListener("change",(e)=>{

    if(!e.target.classList.contains("prediction-select")){

        return;

    }

    let player;

    let official=false;

    if(App.currentView==="official"){

        player=OfficialPlayer;

        official=true;

    }else{

        const id=

        localStorage.getItem(

            "current_player"

        );

        player=

        Players.getAll().find(

            p=>p.id===id

        );

    }

    if(!player.predictions){

        player.predictions={};

    }

    if(!player.predictions.groups){

        player.predictions.groups={};

    }

    const group=e.target.dataset.group;

    const team=e.target.dataset.team;

    const value=Number(e.target.value);

    if(!player.predictions.groups[group]){

        player.predictions.groups[group]={};

    }

    Object.keys(

        player.predictions.groups[group]

    ).forEach(key=>{

        if(

            player.predictions.groups[group][key]

            ===value

        ){

            player.predictions.groups[group][key]="";

        }

    });

    player.predictions.groups[group][team]=value;

    if(official){

        localStorage.setItem(

            "official_prediction",

            JSON.stringify(

                OfficialPlayer.predictions

            )

        );

    }else{

        const players=

        Players.getAll();

        Storage.updatePlayers(players);

    }

    App.render();

});

/*=========================================================
FIN
=========================================================*/