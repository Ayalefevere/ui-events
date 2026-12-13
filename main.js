/* De eerste interactie is al voor jullie uitgewerkt
   Als je op het 2e linkje klikt (Design), springt deze omhoog */

// 2. Jump animation on the Design link 

// Stap 1: selecteer het Design linkje, en sla deze op in een variabele
let designLink = document.querySelector('a[href="#design"]')

// Stap 2: voeg de (click) event listener toe aan de link, met een callback functie
// In dit geval wordt de jumpHandler functie aangeroepen, zodra je op het linkje klikt
designLink.addEventListener('click', jumpHandler)

// Deze jumpHandler functie staat klaar voor als we 'm aanroepen; deze wordt dus
// _niet_ meteen bij het laden van de pagina aangeroepen
function jumpHandler() {
  // Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
  designLink.classList.toggle('jump')
}

// Extraatje, waardoor de class weer weggehaald wordt zodra de animatie afgelopen is
// Dit is trouwens geen UIEvent, maar een AnimationEvent
designLink.addEventListener('animationend', jumpHandler)


// 1. Scale animation on the Frontend link 

// Stap 1: selecteer het linkje
const scaleLink = document.querySelector('a[href="#frontend"]')

// Stap 2: voeg de (click) event listener toe aan de link, met een callback functie
scaleLink.addEventListener('click', function (){
  // Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
  scaleLink.classList.toggle('scale')
})


// 3. Translate animation on the &and link 

// Stap 1: selecteer het linkje
const translateLink = document.querySelector('a[href="#and"]')

// Stap 2: voeg de (click) event listener toe aan de link, met een callback functie
translateLink.addEventListener('click', function (){
  // Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
  translateLink.classList.toggle('translate')
})


// 4. Shake animation on the Developement link 

// Stap 1: selecteer het linkje
const shakeLink = document.querySelector('a[href="#development"]')

// Stap 2: voeg de (double click) event listener toe aan de link, met een callback functie
shakeLink.addEventListener('dblclick', function (){
  // Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
  shakeLink.classList.toggle('shake')
})


// 5. Color change animation on the Sprint 5 link 

// Stap 1: selecteer het linkje
const colorLink = document.querySelector('a[href="#sprint-5"]')

// Stap 2: voeg de (focus) event listener toe aan de link, met een callback functie
colorLink.addEventListener('focus', function (){
  // Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
  colorLink.classList.toggle('colorchange')
})

// 6. Text change animation on the Fix link 

// Stap 1: selecteer het linkje
const textchangeLink = document.querySelector('a[href="#fix"]')

// Stap 2: voeg de (mouseover) event listener toe aan de link, met een callback functie
textchangeLink.addEventListener('mouseover', function (){
  // Stap 3: Met textcontent kun je de tekst veranderen zodra je met de muis over de button gaat 
  textchangeLink.textContent = "Hallo";
})

// 7. Rotate animation on the The link 

// Stap 1: selecteer het linkje
const rotateLink = document.querySelector('a[href="#the"]')

// Stap 2: voeg de (mouseout) event listener toe aan de link, met een callback functie
rotateLink.addEventListener('mouseout', function (){
  // Stap 3: Met de class kun je de button laten draaien als je de button loslaat 
  rotateLink.classList.toggle('rotate');
})


// 8. Flip animation on the Flow link 

// Stap 1: selecteer het linkje
const flipLink = document.querySelector('a[href="#flow"]')

// Stap 2: voeg de (mousedown) event listener toe aan de link, met een callback functie
flipLink.addEventListener('mousedown', function (){
  // Stap 3: Met de class kun je de button laten draaien als je de button loslaat 
  flipLink.classList.toggle('flip');
})


  // Flip-back animation on the Flow link 

  // Stap 2: voeg de (mouseup) event listener toe aan de link, met een callback functie
  flipLink.addEventListener('mouseup', function (){
    // Stap 3: Met de class kun je de button laten draaien als je de button loslaat 
    flipLink.classList.toggle('flipback');
  })


// 9.  Color change with key animation on the User link 

// Stap 1: selecteer het linkje
const keycolorchangeLink = document.querySelector('a[href="#user"]')

// Stap 2: voeg de (keyup) event listener toe aan de link, met een callback functie. 
// Pak de class waarmee je de kleur verandert als je op een toets drukt
document.addEventListener('keyup', function (event){
    keycolorchangeLink.classList.remove("keychange-a", "keychange-y")

  // Stap 3: Met de class kun je de button van kleur veranderen doormiddel van een specifieke toets indrukken 
    const letter = event.key.toLowerCase();
  
    keycolorchangeLink.classList.add("keychange-"+ letter);
})


// 10.  Blow up link as ballon animation on the Interface link 

// Stap 1: selecteer het linkje
const ballonblow = document.querySelector('a[href="#interface"]')

// Stap 2: voeg de (keydown) event listener toe aan de link, met een callback functie. 
// Daarmee blaas je het op als een ballon als je een toets indrukt
document.addEventListener('keydown', function () {

  ballonblow.classList.add("ballonblow")
});

// Stap 3: voeg de (keyup) event listener toe aan de link, met een callback functie. 
// Daarmee word die weer kleiner dus gaat de ballon leeg als je de toets loslaat
    document.addEventListener('keyup', function () {
      
    ballonblow.classList.remove("ballonblow")
});



// 11. Font size bigger or smaller with scrolling on the Events link 

// Stap 1: selecteer het linkje 
const wheel = document.querySelector('a[href="#events"]')

// Dit is voor de standaard font-size
let fontSize = 18

// Stap 2: voeg de (wheel) event listener toe aan de link. DeltaY kijkt naar de scroll beweging. 
wheel.addEventListener("wheel", (event) => {
  if (event.deltaY < 0) {
    fontSize += 2;
  } else {
    fontSize -= 2;
  }

// Stap 3: Zet de fontgrootte in pixels
wheel.style.fontSize = `${fontSize}px`;
});


// 12. Gradient follow mouse animation on the Interaction link 

// Stap 1: selecteer het linkje
const gradientFollow = document.querySelector('a[href="#interaction"]');

// Stap 2: voeg de (mousemove) event listener toe aan de link.
if (gradientFollow) {
  gradientFollow.addEventListener("mousemove", (event) => {

// Stap 3: Met de css variable update je de --x en --y met de muispositie in de button 
  gradientFollow.style.setProperty("--x", `${event.offsetX}px`);
  gradientFollow.style.setProperty("--y", `${event.offsetY}px`);
});
}




// Ga zelf verder met de overige elementen, aan de hand van de instructies
// Maak bijvoorbeeld een scale animatie als je op de Frontend link klikt

// Stap 1: querySelector
// let scaleLink = document.querySelector...

// Stap 2: addEventListener
// scaleLink.addEventListener...

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
// scaleLink.classList.toggle...