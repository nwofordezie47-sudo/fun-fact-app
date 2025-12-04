const API_URL = 'https://uselessfacts.jsph.pl/api/v2/facts/random?language=en';
const factContent = document.getElementById('fact-content');
const nextBtn = document.getElementById('next-btn');

async function fetchFact() {
    nextBtn.disabled = true;
    nextBtn.textContent = 'Loading...';
    
    factContent.style.opacity = '0.5';

    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        displayFact(data.text);
    } catch (error) {
        console.error('Error fetching fact:', error);
        factContent.innerHTML = `<p style="color: #ef4444;">Oops! Couldn't get a fact. Try again!</p>`;
    } finally {
        nextBtn.disabled = false;
        nextBtn.textContent = 'Next Fact';
        factContent.style.opacity = '1';
    }
}

function displayFact(text) {
    factContent.innerHTML = `<p class="fade-in">${text}</p>`;
}

nextBtn.addEventListener('click', fetchFact);

document.addEventListener('DOMContentLoaded', fetchFact);
