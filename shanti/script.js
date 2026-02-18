const music = document.getElementById('bgMusic');

/**
 * Moves from the intro screen to the main stage.
 * Starts the background music.
 */
function initExperience() {
    // Browsers require a click to play music
    music.play().catch(e => console.log("Audio play blocked until interaction"));
    
    document.getElementById('intro-modal').classList.add('hidden');
    document.getElementById('main-stage').classList.remove('hidden');
}

/**
 * Shows the sad face screen if user chooses "stay behind"
 */
function showSadness() {
    document.getElementById('intro-modal').classList.add('hidden');
    document.getElementById('sad-screen').classList.remove('hidden');
}

/**
 * Universal back function to return to the poetic prompt
 */
function goBack() {
    document.getElementById('main-stage').classList.add('hidden');
    document.getElementById('sad-screen').classList.add('hidden');
    document.getElementById('intro-modal').classList.remove('hidden');
    
    // Ensure all items are unzoomed when returning
    document.querySelectorAll('.item').forEach(el => el.classList.remove('zoomed'));
}

/**
 * Handles the "Pop/Zoom" effect for the videos and images.
 * Centers the item and brings it to the front.
 */
function popItem(el, event) {
    // Prevent the background click (spawnHeart) from firing
    event.stopPropagation();
    
    if (el.classList.contains('zoomed')) {
        el.classList.remove('zoomed');
    } else {
        // Unzoom any other item first so only one is big
        document.querySelectorAll('.item').forEach(item => item.classList.remove('zoomed'));
        el.classList.add('zoomed');
    }
}

/**
 * Spawns a pixelated heart particle at the mouse/touch position.
 */
function spawnHeart(e) {
    const heart = document.createElement('div');
    heart.className = 'heart-pixel';
    
    // Position based on click
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px';
    
    // Randomize colors from the scarlet/pink palette
    const colors = ['#ff4d4d', '#9b111e', '#ffb7c5'];
    heart.style.background = colors[Math.floor(Math.random() * colors.length)];
    
    document.body.appendChild(heart);
    
    // Remove heart from the document after animation finishes
    setTimeout(() => {
        heart.remove();
    }, 800);
}

/**
 * Global click listener: if the user clicks the background (not an item),
 * close any currently zoomed/popped items.
 */
document.addEventListener('click', (e) => {
    if (!e.target.closest('.item')) {
        document.querySelectorAll('.item').forEach(el => el.classList.remove('zoomed'));
    }
});