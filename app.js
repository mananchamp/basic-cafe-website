document.addEventListener('DOMContentLoaded', () => {
    console.log("=================================");
    console.log("WELCOME TO JOE'S COFFEE WEBSITE!");
    console.log("VERSION: 1.0.4 (RELEASED 1999)");
    console.log("MADE WITH COFFEE AND NOTEPAD!");
    console.log("DO NOT STEAL THE CODE OR THE GIFS!");
    console.log("=================================");

    // --- 1. Visitor Hit Counter ---
    const counterEl = document.getElementById('hit-counter');
    if (counterEl) {
        // Get hits from localStorage or default to 42
        let currentHits = parseInt(localStorage.getItem('joe-coffee-hits') || '42');
        currentHits += 1;
        localStorage.setItem('joe-coffee-hits', currentHits.toString());
        
        // Pad hits with zeroes (e.g. 000043)
        const paddedHits = currentHits.toString().padStart(6, '0');
        counterEl.innerText = paddedHits;

        // Auto-increment randomly to simulate heavy traffic
        setInterval(() => {
            currentHits += Math.floor(Math.random() * 3) + 1;
            counterEl.innerText = currentHits.toString().padStart(6, '0');
        }, 3000);
    }

    // --- 2. Bad Guestbook Script ---
    const guestForm = document.getElementById('bad-guestbook-form');
    const guestList = document.getElementById('gb-list');

    if (guestForm && guestList) {
        guestForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('gb-name').value;
            const msg = document.getElementById('gb-msg').value;
            
            // Create a retro entry
            const newEntry = document.createElement('p');
            newEntry.style.border = '2px dashed red';
            newEntry.style.padding = '5px';
            newEntry.style.backgroundColor = 'yellow';
            newEntry.style.color = 'black';
            newEntry.innerHTML = `<i>${name}:</i> "${msg}" <img src="https://web.archive.org/web/20091027084534im_/http://geocities.com/Tokyo/Towers/4462/new.gif" alt="new" width="28">`;
            
            // Prepend new entry
            guestList.insertBefore(newEntry, guestList.firstChild);
            
            // Clear form
            guestForm.reset();
            alert("THANK YOU FOR SIGNING MY GUESTBOOK!!!");
        });
    }

    // --- 3. Auto-play Audio Fallback ---
    // Browsers block autoplay audio until a user click occurs
    const audio = document.getElementById('bg-sound');
    if (audio) {
        document.body.addEventListener('click', () => {
            if (audio.paused) {
                audio.play().catch(e => console.log("Audio play blocked: " + e));
            }
        }, { once: true });
    }
});
