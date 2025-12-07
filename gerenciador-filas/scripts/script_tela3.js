const socket = io();
let novaImagemBase64 = null;
document.getElementById("bgUpload").addEventListener("change", function(){
  const reader = new FileReader();
  reader.onloadend = ()=>{novaImagemBase64 = reader.result;};
  reader.readAsDataURL(this.files[0]);
});
function salvarConfig(){
  const url = document.getElementById("videoURL").value.trim();
  let embedURL = url.includes("youtube") ? `https://www.youtube.com/embed/${url.split("v=")[1].split("&")[0]}?playlist=${url.split("v=")[1].split("&")[0]}&loop=1&autoplay=1&mute=1` : "";
  const update = {videoURL:embedURL, tempoVoltar:Number(document.getElementById("tempo").value)};
  if(novaImagemBase64) update.bgImage2 = update.bgImage3 = novaImagemBase64;
  socket.emit("update_config", update);
}
function limpar(){socket.emit("limpar_chamada");}
