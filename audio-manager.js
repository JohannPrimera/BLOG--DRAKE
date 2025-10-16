/**
 * Audio Manager Simple
 * Este script hace que solo se pueda reproducir un audio a la vez
 * Cuando reproduces uno nuevo, automáticamente pausa el anterior
 */

// Variable para guardar qué audio está sonando actualmente
let audioActual = null;

// Función que se ejecuta cuando la página está lista
document.addEventListener('DOMContentLoaded', function() {
    console.log('Audio Manager iniciado');
    configurarAudios();
});

// Función principal que configura todos los audios
function configurarAudios() {
    // Buscar todos los elementos <audio> en la página
    const todosLosAudios = document.querySelectorAll('audio');
    
    console.log('Encontrados ' + todosLosAudios.length + ' audios');
    
    // Para cada audio, agregar los eventos
    todosLosAudios.forEach(function(audio) {
        configurarUnAudio(audio);
    });
}

// Función que configura un audio individual
function configurarUnAudio(audio) {
    
    // Cuando el audio empieza a sonar
    audio.addEventListener('play', function() {
        console.log('Reproduciendo: ' + audio.src);
        
        // Si hay otro audio sonando, pausarlo
        if (audioActual && audioActual !== audio) {
            console.log('Pausando audio anterior');
            audioActual.pause();
        }
        
        // Guardar este audio como el actual
        audioActual = audio;
    });
    
    // Cuando el audio se pausa
    audio.addEventListener('pause', function() {
        console.log('Audio pausado: ' + audio.src);
        
        // Si este era el audio actual, limpiar la variable
        if (audioActual === audio) {
            audioActual = null;
        }
    });
    
    // Cuando el audio termina
    audio.addEventListener('ended', function() {
        console.log('Audio terminado: ' + audio.src);
        
        // Si este era el audio actual, limpiar la variable
        if (audioActual === audio) {
            audioActual = null;
        }
    });
    
    // Si hay error al cargar el audio
    audio.addEventListener('error', function() {
        console.log('Error al cargar audio: ' + audio.src);
    });
}

// Función para pausar todos los audios (opcional)
function pausarTodosLosAudios() {
    const todosLosAudios = document.querySelectorAll('audio');
    
    todosLosAudios.forEach(function(audio) {
        audio.pause();
    });
    
    audioActual = null;
    console.log('Todos los audios pausados');
}

// Hacer la función disponible globalmente para usar desde la consola
window.pausarTodosLosAudios = pausarTodosLosAudios;