let seconds = 0;
let minutes = 0;
let hours = 0;
let miliseconds = 0;
let cronometro_principal;
let is_runnin = false;
let time_mark_array = [];
let time = 0
let seconds_display = 0
let minutes_display = 0
let hours_display = 0

function rodar_cronometro_principal() {
    // Só vai rodar se a variável boolean for false
    if (is_runnin == false) {
        cronometro_principal = (

            setInterval(function () {
                //acumulando os segundos
                seconds++
                seconds_display++

                //definindo que o cronometro ja esta rodando
                is_runnin = true;

                if (seconds >= 60) {
                    if ((seconds % 60).toFixed(0) == 0) {
                        minutes++
                        minutes_display++
                        seconds_display = 0
                    }
                }

                if (minutes >= 60) {
                    if ((minutes % 60).toFixed(0) == 0) {
                        hours++
                        minutes_display = 0

                    }
                }

                time = `${hours}:${minutes_display}:${seconds_display}`;
                document.querySelector(".cronometro-display").innerHTML = `${time}`
            }, 1000)
        )
    } else {
        alert("O Crônometro já esta ligado!")
    }
}

function stop_cronometro_principal() {
    clearInterval(cronometro_principal) //parando cronometro principal
    is_runnin = false;
}

function time_mark() {
    if ((seconds == 0) && (hours == 0) && (minutes == 0)) {
        alert("O Cronômetro esta zerado")
    } else {

        let time_mark_item = {
            markseconds: null,
            markminutes: null,
            markhours: null
        }

        time_mark_item.markseconds = seconds_display
        time_mark_item.markminutes = minutes_display
        time_mark_item.markhours = hours

        time_mark_array.push(
            time_mark_item
        )

        let mySpan = document.createElement("span"); //criando elementos com javascript

        for (let index = 0; index < time_mark_array.length; index++) {
            const element = time_mark_array[index];
            mySpan.innerHTML = `${element.markhours}:${element.markminutes}:${element.markseconds}`
        }

        //adicionamento meu elemento aonde eu quero
        document.querySelector(".cronometro-display-time-mark").appendChild(mySpan)
    }
}

function zerar_cronometro() {
    stop_cronometro_principal()
    time_mark_array = []
    document.querySelector(".cronometro-display-time-mark").innerHTML = null
    is_runnin = false;
    seconds = 0;
    minutes = 0;
    hours = 0;
    seconds_display = 0
    minutes_display = 0
    hours_display = 0
    time = `${hours}:${minutes_display}:${seconds_display}`;
    document.querySelector(".cronometro-display").innerHTML = `${time}`
}























// A ideia do cronometro marcado era que o usuário poderia definir o tempo específico que queria, mas fiquei travado em como mostrar o decaimento do tempo que ele definiu,
//consegui desenvolver a lógica que percorre o tempo que ele definiou, mas eu não sei como mostrar isso a ele ;-;
// function rodar_cronometro_marcado() {

//     // Aqui eu devo capturar os dados do usuário

//     seconds = 0
//     minutes = 0
//     hours = 0

//     let cronometro_marcado = (
//         setInterval(() => {


//             if (hours > 0) {
//                 minutes = minutes + (hours * 60)
//             }

//             if (minutes > 0) {
//                 seconds = seconds + (minutes * 60)
//             }

//             if (seconds > 0) {
//                 miliseconds = miliseconds + (seconds * 1000)
//             }


//             if ((seconds == 0) && (hours == 0) && (minutes == 0)) {
//                 clearInterval(cronometro_marcado) //parando marcado pois o tempo do usuário acabou
//             }

//         }, miliseconds)

//     )
// }

// // minutos * 60 = segundos
// //horas * 60 = minutos
// //descobrir por quanto tempo o cronometro deve rodar

// if(seconds % 60 )