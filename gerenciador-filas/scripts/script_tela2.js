const socket = io();
function gerarSenha(){
  const nome = document.getElementById("nome").value;
  const placa = document.getElementById("placa").value;
  const tipo = document.getElementById("tipo").value;
  if(!nome||!placa) return alert("Preencha todos os campos");
  socket.emit("nova_senha",{nome,placa,tipo,guiche:1});
  alert("Senha gerada!");
}
