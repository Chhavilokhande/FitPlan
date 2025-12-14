document.addEventListener('DOMContentLoaded', () => {
    const feedContainer = document.getElementById('feedContainer');
    const token = localStorage.getItem('token');

    if (feedContainer) {
        fetch('http://localhost:3000/feed', {
            headers: { 'Authorization': `Bearer ${token}` }
        })
        .then(res => res.json())
        .then(feed => {
            feedContainer.innerHTML = feed.map(plan => `
                <div class="card plan">
                    <div>
                        <h3>${plan.title}</h3>
                        <p>Trainer: ${plan.trainerName}</p>
                        <p>${plan.isSubscribed ? 'Subscribed' : 'Price: $' + plan.price}</p>
                    </div>
                    <div>
                        ${plan.isSubscribed ? '' : `<button onclick="subscribe(${plan.id})">Subscribe</button>`}
                    </div>
                </div>
            `).join('');
        });
    }
});

function subscribe(planId) {
    alert(`Simulated subscription to plan ${planId}`);
    // Call backend API if needed
}
