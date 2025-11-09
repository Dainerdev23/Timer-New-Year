const newYear = new Date("Jan 01 2026").getTime();

setInterval(() => {
  const now = Date.now();
  const longitud = newYear - now;

  const dia = Math.floor(longitud / (1000 * 60 * 60 * 24));
  const hora = Math.floor((longitud % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutos = Math.floor((longitud % (1000 * 60 * 60)) / (1000 * 60)); 
  const segundos = Math.floor((longitud % (1000 * 60)) / 1000);

  const days = document.getElementById("day");
  days.textContent=dia;


  const hours = document.getElementById("hour");
  hours.textContent= hora;

  const minutes = document.getElementById("minutes");
  minutes.textContent = minutos;

  const seconds = document.getElementById("second");
  seconds.textContent = segundos;


}, 1000);
