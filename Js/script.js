
let text = document.getElementById('text');


window.addEventListener('scroll', () => {
    let value = window.scrollY;
    
    // Move text further down and behind with increased multiplier
    let textMovement = value * 2;
    
    // Fade out text as it moves down
    // Start fading at 300px, completely transparent by 600px
    let opacity = Math.max(0, 1 - (textMovement / 500));
    
    text.style.marginTop = `${textMovement}px`;
    text.style.opacity = opacity;


    

});