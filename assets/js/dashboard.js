function DashboardView(){

return `

<div class="page">

    <div class="welcome-card">

        <h2>

            Bienvenido 👋

        </h2>

        <p>

            Esta aplicación administrará todos los pronósticos del Mundial FIFA 2026.

        </p>

    </div>

    <div class="dashboard-grid">

        <div class="dashboard-card">

            <h3>Jugadores</h3>

            <span id="playersCount">

            ${Players.getAll().length}

            </span>

        </div>

        <div class="dashboard-card">

            <h3>Pronósticos</h3>

            <span>

                0

            </span>

        </div>

        <div class="dashboard-card">

            <h3>Líder</h3>

            <span>

                ---

            </span>

        </div>

        <div class="dashboard-card">

            <h3>Versión</h3>

            <span>

                0.2.0

            </span>

        </div>

    </div>

</div>

`;

}

function PlayersView(){

return `

<div class="page">

<h1>

Jugadores

</h1>

<p>

Aquí administraremos los participantes.

</p>

</div>

`;

}

function OfficialView(){

return `

<div class="page">

<h1>

Resultado Oficial

</h1>

</div>

`;

}

function PredictionView(){

return `

<div class="page">

<h1>

Pronósticos

</h1>

</div>

`;

}

function RankingView(){

return `

<div class="page">

<h1>

Clasificación

</h1>

</div>

`;

}

function SettingsView(){

return `

<div class="page">

<h1>

Configuración

</h1>

</div>

`;

}