const questionContainer = document.getElementById('questionContainer');
const resultContainer = document.getElementById('resultContainer');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

// Function to move the No button to a random position
function moveNoButton() {
    const noBtnRect = noBtn.getBoundingClientRect();

    // Calculate max X and Y positions within the viewport
    const maxX = window.innerWidth - noBtnRect.width;
    const maxY = window.innerHeight - noBtnRect.height;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.position = 'fixed'; // Use fixed to position relative to the viewport
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

// Event listeners
noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', moveNoButton); // For mobile support

yesBtn.addEventListener('click', () => {
    questionContainer.classList.add('hidden');
    resultContainer.classList.remove('hidden');
});
