/*
=========================================================
Mundial2026 Predictor

Versión: 0.2.0

Archivo:
app.js

=========================================================
*/

const App = {

    currentView: "dashboard",

    init(){

        this.loadEvents();

        this.render();

    },

    loadEvents(){

        document
            .querySelectorAll(".menu-item")
            .forEach((button,index)=>{

                button.addEventListener("click",()=>{

                    document
                        .querySelectorAll(".menu-item")
                        .forEach(btn=>btn.classList.remove("active"));

                    button.classList.add("active");

                    const views=[
                        "dashboard",
                        "players",
                        "official",
                        "predictions",
                        "ranking",
                        "settings"
                    ];

                    this.currentView=views[index];

                    this.render();

                });

            });

    },

    render(){

        const container=document.getElementById("content");

        switch(this.currentView){

            case "dashboard":

                container.innerHTML=DashboardView();

                break;

            case "players":

                container.innerHTML=PlayersView();

                break;

            case "official":

                container.innerHTML=OfficialView();

                break;

            case "predictions":

                container.innerHTML=PredictionView();

                break;

            case "ranking":

                container.innerHTML=RankingView();

                break;

            case "settings":

                container.innerHTML=SettingsView();

                break;

        }

            if(this.currentView==="players"){
                const input=document.getElementById("searchPlayer");
                if(input){
                    input.focus();
                }
            }
        }


};


document.addEventListener("DOMContentLoaded",()=>{

    App.init();

});