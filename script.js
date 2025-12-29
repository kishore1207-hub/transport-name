// DOM Elements
const trackForm = document.getElementById('track-form');
const trackInput = document.getElementById('track-input');
const trackResult = document.getElementById('track-result');
const trackStatusText = document.getElementById('track-status-text');

// Mock Data for Tracking
const MOCK_DB = {
    'TRK001': { status: 'In Transit', location: 'New York, US', eta: '2 days' },
    'TRK002': { status: 'Delivered', location: 'London, UK', eta: 'Arrived' },
    'TRK003': { status: 'Pending', location: 'Shanghai, CN', eta: 'TBD' }
};

// Tracking Function
if (trackForm) {
    trackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = trackInput.value.trim().toUpperCase();
        
        // Reset animation
        trackResult.style.display = 'none';
        trackResult.classList.remove('error');
        
        // Simulate API delay
        const btn = trackForm.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'Searching...';
        btn.disabled = true;

        setTimeout(() => {
            trackResult.style.display = 'block';
            
            if (MOCK_DB[id]) {
                const data = MOCK_DB[id];
                trackStatusText.innerHTML = `
                    <strong>Status:</strong> ${data.status}<br>
                    <strong>Location:</strong> ${data.location}<br>
                    <strong>ETA:</strong> ${data.eta}
                `;
            } else {
                trackResult.classList.add('error');
                trackStatusText.innerText = `Error: Shipment ID '${id}' not found. Try TRK001.`;
            }

            btn.innerText = originalText;
            btn.disabled = false;
        }, 800);
    });
}

// Quote Form (Simple Alert for MVP)
const quoteForm = document.querySelector('.quote-form');
if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! Your quote request has been sent to our logistics team.');
        quoteForm.reset();
    });
}

// Smooth Scroll for Anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
