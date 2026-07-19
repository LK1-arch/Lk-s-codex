// Lista de frases
const frasesDia = [

"Espero que hoy tengas un día maravilloso ❤️",

"Confío mucho en ti.",

"Hoy será un gran día."

];

const frasesTarde = [

"Espero que tu día vaya muy bien ❤️",

"No olvides descansar un poquito.",

"Sigue así, estoy orgulloso de ti."

];

const frasesNoche = [

"Descansa mucho ❤️",

"Gracias por existir.",

"Espero que tengas lindos sueños."

];

// Hora actual
const hora = new Date().getHours();

const saludo = document.getElementById("saludo");
const frase = document.getElementById("frase");

// Saludo
if(hora >= 5 && hora < 12){

    saludo.textContent = "🌅 Buenos días,";

}else if(hora >= 12 && hora < 19){

    saludo.textContent = "☀️ Buenas tardes,";

}else{

    saludo.textContent = "🌙 Buenas noches,";

}

// Frase aleatoria
let lista;

if(hora >= 5 && hora < 12){

    lista = frasesDia;

}
else if(hora >= 12 && hora < 19){

    lista = frasesTarde;

}
else{

    lista = frasesNoche;

}

const numero = Math.floor(Math.random()*lista.length);

frase.textContent = lista[numero];

const contador = document.getElementById("contador");

// Fecha en que comenzaron
const inicio = new Date("2026-06-06");

// Fecha de hoy
const hoy = new Date();

// Diferencia en milisegundos
const diferencia = hoy - inicio;

// Convertimos a días
const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

contador.textContent = `❤️ Han pasado ${dias} días desde que comenzó nuestra historia.`;

const mes = hoy.getMonth() + 1;
const dia = hoy.getDate();

// Cambia estos números
const cumpleMes = 3;
const cumpleDia = 19;

if(mes === cumpleMes && dia === cumpleDia){

    saludo.textContent = "🎉 ¡Feliz cumpleaños, Ezequiel! ❤️";

    frase.textContent = "Espero que este día sea tan maravilloso como tú. Gracias por existir. ❤️";

}

// Cambiar el fondo según la hora
if (hora >= 5 && hora < 12) {

    document.body.style.background =
    "linear-gradient(135deg,#FFD89B,#19547B)";

}
else if (hora >= 12 && hora < 19) {

    document.body.style.background =
    "linear-gradient(135deg,#74ebd5,#9face6)";

}
else {

    document.body.style.background =
    "linear-gradient(135deg,#141E30,#243B55)";

}

const reloj = document.getElementById("reloj");

function actualizarHora(){

    const ahora = new Date();

    let horas = String(ahora.getHours()).padStart(2,"0");
    let minutos = String(ahora.getMinutes()).padStart(2,"0");

    reloj.textContent = `🕒 ${horas}:${minutos}`;

}

actualizarHora();

setInterval(actualizarHora,1000);

const estrellas = document.getElementById("estrellas");

if(hora >= 19 || hora < 5){

    for(let i=0;i<80;i++){

        const estrella=document.createElement("div");

        estrella.className="estrella";

        estrella.style.left=Math.random()*100+"%";

        estrella.style.top=Math.random()*100+"%";

        estrella.style.animationDelay=Math.random()*2+"s";

        estrellas.appendChild(estrella);

    }

}

const momento = document.getElementById("momento");

if(hora >= 5 && hora < 12){

    momento.textContent="🌅";

}
else if(hora >= 12 && hora < 19){

    momento.textContent="☀️";

}
else{

    momento.textContent="🌙";

}

const card = document.querySelector(".card");

if(hora >= 5 && hora < 12){

    card.style.border="2px solid rgba(255,220,150,.4)";

}
else if(hora >= 12 && hora < 19){

    card.style.border="2px solid rgba(180,220,255,.4)";

}
else{

    card.style.border="2px solid rgba(255,255,255,.15)";

}

const particulas=document.getElementById("particulas");

for(let i=0;i<25;i++){

    const p=document.createElement("div");

    p.className="particula";

    p.style.left=Math.random()*100+"%";

    p.style.animationDuration=(8+Math.random()*8)+"s";

    p.style.animationDelay=Math.random()*10+"s";

 if(hora>=5 && hora<12){

        p.style.background="#FFE9A8";

    }

    else if(hora>=12 && hora<19){

        p.style.background="#D7F7FF";

    }

    else{

        p.style.background="#FFFFFF";

    }

    particulas.appendChild(p);

}

const solLuna = document.getElementById("sol-luna");
const nubes = document.querySelectorAll(".nube");

if(hora>=5 && hora<12){

    solLuna.style.background="#FFD54F";

}

else if(hora>=12 && hora<19){

    solLuna.style.background="#FFF176";

}

else{

    solLuna.style.background="#E6ECFF";

    nubes.forEach(n=>n.style.display="none");

}

const pantallaInicio = document.getElementById("inicio");

const sonidoInicio = new Audio("sonidos/inicio.mp3");

const mensaje = new Audio("sonidos/mensaje.mp3");

const musica = new Audio("sonidos/musica.mp3");

pantallaInicio.addEventListener("click", ()=>{

    sonidoInicio.play();

    mensaje.play();

    pantallaInicio.style.opacity="0";

    setTimeout(()=>{

        pantallaInicio.remove();

    },800);

});

mensaje.addEventListener("ended", ()=>{

    musica.loop=true;

    musica.volume=0.35;

    musica.play();

});