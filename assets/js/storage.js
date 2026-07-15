/*
=====================================================

Storage Manager

=====================================================
*/

const Storage = {

    KEY: "mundial2026_predictor",

    load() {

        const data = localStorage.getItem(this.KEY);

        if (!data) {

            return {

                players: []

            };

        }

        return JSON.parse(data);

    },

    save(data) {

        localStorage.setItem(

            this.KEY,

            JSON.stringify(data)

        );

    },

    getPlayers() {

        return this.load().players;

    },

    addPlayer(player) {

        const db = this.load();

        db.players.push(player);

        this.save(db);

    },

    updatePlayers(players) {

        const db = this.load();

        db.players = players;

        this.save(db);

    }

};