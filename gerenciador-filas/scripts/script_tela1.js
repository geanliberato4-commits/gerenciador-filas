const socket = io();
let tempoVoltar = 10;
const videoContainer = document.getElementById("videoContainer");
const info = document.getElementById("info");
const nome = document.getElementById("nome");
const placa = document.getElementById("placa");
const guiche = document.getElementById("guiche");
const somChamada = document.getElementById("somChamada");

socket.on("config_updated", config => {
  if(config.videoURL) document.getElementById("video").src = config.videoURL;
  if(config.tempoVoltar) tempoVoltar = config.tempoVoltar;
});

socket.on("senha_chamada", data => {
  nome.innerText = data.nome;
  placa.innerText = data.placa;
  guiche.innerText = "Guichê " + data.guiche;
  info.classList.add("visible");
  somChamada.currentTime = 0;
  somChamada.play();
  setTimeout(()=>{info.classList.remove("visible");}, tempoVoltar*1000);
});

socket.on("limpar_chamada", ()=>{info.classList.remove("visible");});
