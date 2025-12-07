const express = require('express');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http);
const path = require('path');

app.use(express.static(path.join(__dirname,'public')));
app.use('/telas', express.static(path.join(__dirname,'telas')));
app.use('/scripts', express.static(path.join(__dirname,'scripts')));
app.use('/', express.static(__dirname));

let filas = { checklist:[], atendimento:[], pendencia:[], erro:[], nf:[], descarga:[] };
let config = {
  videoURL: "https://www.youtube.com/embed/ATdNTg2vmwg?playlist=ATdNTg2vmwg&loop=1&autoplay=1&mute=1",
  bgImage2: "",
  bgImage3: "",
  tempoVoltar: 10
};

io.on('connection', socket => {
  socket.emit('config_updated', config);
  socket.emit('fila_atualizada', filas);

  socket.on('update_config', newConfig => {
    config = {...config, ...newConfig};
    io.emit('config_updated', config);
  });

  socket.on('nova_senha', data => {
    filas[data.tipo].push(data);
    io.emit('fila_atualizada', filas);
  });

  socket.on('chamar_senha', data => {
    io.emit('senha_chamada', data);
  });

  socket.on('limpar_chamada', () => {
    io.emit('limpar_chamada');
  });
});

http.listen(process.env.PORT || 3000, () => console.log('Servidor rodando'));
