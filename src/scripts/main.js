AOS.init()

const dataDoEvento = new Date("Oct 12, 2025 20:00")
const timeStampDoEvento = dataDoEvento.getTime()

const contaOtempo = setInterval(function(){
    const agora = new Date()
    const timeStampAtual = agora.getTime()

    const distanciaAteOevento = timeStampDoEvento - timeStampAtual

    const diasEmMs = 1000 * 60 *60 *24
    const horasEmMs = 1000 * 60 * 60
    const minutosEmMs = 1000 * 60

    const diasAteOevento = Math.floor(distanciaAteOevento / diasEmMs)
    const horasAteOevento = Math.floor((distanciaAteOevento % diasEmMs) / horasEmMs)
    const minutosAteOevento = Math.floor((distanciaAteOevento % horasEmMs) / minutosEmMs) 
    const segundosAteOevento = Math.floor((distanciaAteOevento % minutosEmMs) / 1000)

    document.getElementById('contador').innerHTML = `${diasAteOevento}d ${horasAteOevento}h ${minutosAteOevento}m ${segundosAteOevento}s`

    if (distanciaAteOevento < 0) {
        clearInterval(contaOtempo)
        document.getElementById('contador').innerHTML = 'Evento expirado'
    }
}, 1000)
