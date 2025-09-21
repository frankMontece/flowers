// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "nunca deje de estar orgulloso de ti", time: 15 },
  { text: "eres una persona fantastica que se esfuerza mucho ", time: 18 },
  { text: "quizas pienses que nadie valora tu esfuerzo o que...", time: 27 },
  { text: "nadie sabe aprecierte, pero yo si lo hago, nunca dej de hacerlo", time: 32 },
  { text: "pero mas alla de decir todo esto que es tan obvio de mi por ti", time: 35 },
  { text: " eh realizado este obsequio para ti...", time: 41 },
  { text: "siempre quise hacer esto por ti, para ti", time: 47 },
  { text: "solo queria que sea el momento adecuado y que seamos tu y yo", time: 54 },
  { text: "quizas no sea lo mismo que una flores reales pero...", time: 59 },
  { text: "es la primera ves que programo para alguien que sea...", time: 67 },
  { text: "de mi propia iniciativa sin beneficio de dinero es decir por trabajo", time: 72 },
  { text: "pero se que vales la pena, vales el esfuerzzo y el tiempo", time: 78 },
  { text: "por eso a pesar de lo que paso entre tu y yo...", time: 83 },
  { text: "nunca me arrepenti en haberte conocido  y estoy feliz de haberme ", time: 91 },
  { text: "ENAMORADO DE TI ", time: 97 },
  { text: "feliz dia para ti, esto lo hago para ti y espero sea de tu agrado ", time: 104 },
  { text: "somos nosotros, somos tu y yo", time: 108 },
  { text: "y siempre lo seremos", time: 144 },
  { text: "recuerda esto siempre, la propio opinion que tengas sobre ti", time: 148 },
  { text: "es la que mas debe tener relevancia e importacia en tu vida", time: 153 },
  { text: "independientemente de la influencia de las palabras de tu entorno/ alrededor", time: 158 },
  { text: "eres buena en lo que haces no lo dudes", time: 164 },
  { text: "siempre estare aqui para ti, para escucharte, aconsejarte y apoyarte", time: 169 },
  { text: "siempre y cuando lo desees", time: 176 },
  { text: "te regalo estas flores porque no quiero que nadie mas lo haga", time: 183 },
  { text: "soy mesquino/egoista en el amor", time: 188 },
  { text: "y lo hagi porque eres lo que quiero para mi ", time: 140 },
];


// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);

