/**
 * Hello World App - JavaScript
 * Handles user interaction and greeting display
 */

/**
 * Greets the user with their entered name
 */
function greetUser() {
    const nameInput = document.getElementById('nameInput');
    const greetingElement = document.getElementById('greeting');
    const name = nameInput.value.trim();
    
    if (name === '') {
        // Show a prompt if no name is entered
        greetingElement.textContent = 'Please enter your name!';
        greetingElement.style.color = '#e74c3c';
    } else {
        // Display the greeting with the user's name
        greetingElement.textContent = `Hello ${name}!`;
        greetingElement.style.color = '#667eea';
    }
    
    // Add animation class
    greetingElement.classList.remove('show');
    // Trigger reflow to restart animation
    void greetingElement.offsetWidth;
    greetingElement.classList.add('show');
}

// Allow pressing Enter key to submit
document.addEventListener('DOMContentLoaded', function() {
    const nameInput = document.getElementById('nameInput');
    
    nameInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            greetUser();
        }
    });
});
