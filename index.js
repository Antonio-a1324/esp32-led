let web = null
let id = 'ESP32MFOF'

web = new Paho.MQTT.Client(
  'broker.hivemq.com',
  8884,
  id
)

web.connect({
  useSSL: true,
  onSuccess: function() {
    alert('Conectado 😁')
  },
  onFailure: function() {
    alert('Não deu bom 😒')
  }
})


function acenderVermelho() {
  const msg = new Paho.MQTT.Mensagem('')
  msg.destinationName = 'senai510/mfof/ligar/vermelho'
  web.send(msg)
}

function acenderVerde() {
  const msg = new Paho.MQTT.Mensagem('')
  msg.destinationName = 'senai510/mfof/ligar/verde'
  web.send(msg)
}
