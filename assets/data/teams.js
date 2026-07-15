/*
=========================================================
Mundial2026 Predictor

Archivo:
teams.js

=========================================================
*/

const TEAMS = [

{id:1,name:"México",code:"MEX"},
{id:2,name:"Sudáfrica",code:"RSA"},
{id:3,name:"Corea del Sur",code:"KOR"},
{id:4,name:"Chequia",code:"CZE"},

{id:5,name:"Canadá",code:"CAN"},
{id:6,name:"Bosnia y Herzegovina",code:"BIH"},
{id:7,name:"Qatar",code:"QAT"},
{id:8,name:"Suiza",code:"SUI"},

{id:9,name:"Brasil",code:"BRA"},
{id:10,name:"Marruecos",code:"MAR"},
{id:11,name:"Haití",code:"HAI"},
{id:12,name:"Escocia",code:"SCO"},

{id:13,name:"Estados Unidos",code:"USA"},
{id:14,name:"Paraguay",code:"PAR"},
{id:15,name:"Australia",code:"AUS"},
{id:16,name:"Turquía",code:"TUR"},

{id:17,name:"Alemania",code:"GER"},
{id:18,name:"Curazao",code:"CUW"},
{id:19,name:"Costa de Marfil",code:"CIV"},
{id:20,name:"Ecuador",code:"ECU"},

{id:21,name:"Países Bajos",code:"NED"},
{id:22,name:"Japón",code:"JPN"},
{id:23,name:"Suecia",code:"SWE"},
{id:24,name:"Túnez",code:"TUN"},

{id:25,name:"Bélgica",code:"BEL"},
{id:26,name:"Egipto",code:"EGY"},
{id:27,name:"Irán",code:"IRN"},
{id:28,name:"Nueva Zelanda",code:"NZL"},

{id:29,name:"España",code:"ESP"},
{id:30,name:"Cabo Verde",code:"CPV"},
{id:31,name:"Arabia Saudita",code:"KSA"},
{id:32,name:"Uruguay",code:"URU"},

{id:33,name:"Francia",code:"FRA"},
{id:34,name:"Senegal",code:"SEN"},
{id:35,name:"Irak",code:"IRQ"},
{id:36,name:"Noruega",code:"NOR"},

{id:37,name:"Argentina",code:"ARG"},
{id:38,name:"Argelia",code:"ALG"},
{id:39,name:"Austria",code:"AUT"},
{id:40,name:"Jordania",code:"JOR"},

{id:41,name:"Portugal",code:"POR"},
{id:42,name:"RD Congo",code:"COD"},
{id:43,name:"Uzbekistán",code:"UZB"},
{id:44,name:"Colombia",code:"COL"},

{id:45,name:"Inglaterra",code:"ENG"},
{id:46,name:"Croacia",code:"CRO"},
{id:47,name:"Ghana",code:"GHA"},
{id:48,name:"Panamá",code:"PAN"}

];

function getTeam(id){

    return TEAMS.find(team=>team.id===id);

}