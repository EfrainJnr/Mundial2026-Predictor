/*
=========================================================

Mundial2026 Predictor
Archivo: official.js

=========================================================
*/

const Official = {

    STORAGE_KEY: "official_result",

    data: null,

    init() {

        this.load();

    },

    load() {

        const saved = localStorage.getItem(this.STORAGE_KEY);

        if (saved) {

            this.data = JSON.parse(saved);

            return;

        }

        this.data = {};

        for (const group in GROUPS) {

            this.data[group] = GROUPS[group].map(teamId => ({

                teamId,

                position: null

            }));

        }

        this.save();

    },

    save() {

        localStorage.setItem(

            this.STORAGE_KEY,

            JSON.stringify(this.data)

        );

    },

    updatePosition(group, teamId, position) {

        position = Number(position);

        const teams = this.data[group];

        const duplicate = teams.find(t => t.position === position);

        if (duplicate) {

            duplicate.position = null;

        }

        const team = teams.find(t => t.teamId === teamId);

        team.position = position;

        this.save();

    },

    renderGroup(groupName) {

        const teams = this.data[groupName];

        return `

<div class="official-group">

<div class="official-group-title">

Grupo ${groupName}

</div>

${teams.map(team => {

const info = getTeam(team.teamId);

return `

<div class="official-team">

<div class="official-team-name">

${info.name}

</div>

<select

class="official-position"

data-group="${groupName}"

data-team="${team.teamId}"

>

<option value="">Posición</option>

<option value="1" ${team.position===1?"selected":""}>1°</option>

<option value="2" ${team.position===2?"selected":""}>2°</option>

<option value="3" ${team.position===3?"selected":""}>3°</option>

<option value="4" ${team.position===4?"selected":""}>4°</option>

</select>

</div>

`;

}).join("")}

</div>

`;

    },

    render() {

        return `

<div class="page">

<div class="page-header">

<div>

<h1>

Resultado Oficial

</h1>

<p>

Selecciona el orden final de cada grupo.

</p>

</div>

</div>

<div class="official-grid">

${Object.keys(GROUPS)

.map(group => this.renderGroup(group))

.join("")}

</div>

</div>

`;

    },

    bindEvents() {

        document

        .querySelectorAll(".official-position")

        .forEach(select => {

            select.addEventListener("change", e => {

                const group = e.target.dataset.group;

                const team = Number(e.target.dataset.team);

                const position = e.target.value;

                this.updatePosition(

                    group,

                    team,

                    position

                );

                App.render();

            });

        });

    }

};

Official.init();

function OfficialView(){

    setTimeout(()=>{

        Official.bindEvents();

    },0);

    return Official.render();

}