let indice = 0;

const preguntas = [

{
pregunta:"¿Capital de México?",
opciones:["Ciudad de México","Guadalajara","Monterrey"],
correcta:"A"
},

{
pregunta:"¿Cuánto es 2 + 2?",
opciones:["3","4","5"],
correcta:"B"
},

{
pregunta:"¿Cuál es el planeta rojo?",
opciones:["Marte","Venus","Júpiter"],
correcta:"A"
},

{
pregunta:"¿Cuántos días tiene una semana?",
opciones:["5","6","7"],
correcta:"C"
},

{
pregunta:"¿Cuál es el océano más grande?",
opciones:["Atlántico","Pacífico","Índico"],
correcta:"B"
}

];

function verificar(respuesta){

if(respuesta===preguntas[indice].correcta){

document.getElementById("resultado").innerHTML="✅ Correcto";

}else{

document.getElementById("resultado").innerHTML="❌ Incorrecto";

}

}

function siguientePregunta(){

indice++;

if(indice>=preguntas.length){

indice=0;

}

document.getElementById("pregunta").innerHTML=
preguntas[indice].pregunta;

let botones=document.getElementsByTagName("button");

botones[0].innerHTML=preguntas[indice].opciones[0];
botones[1].innerHTML=preguntas[indice].opciones[1];
botones[2].innerHTML=preguntas[indice].opciones[2];

document.getElementById("resultado").innerHTML="";

}
