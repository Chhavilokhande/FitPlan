document.addEventListener('DOMContentLoaded', () => {
    const plansContainer = document.getElementById('plansContainer');
    if (plansContainer) {
        fetch('http://localhost:3000/plans')
            .then(res => res.json())
            .then(plans => {
                plansContainer.innerHTML = plans.map(plan => `
                    <div class="card">
                        <h3>${plan.title}</h3>
                        <p>Trainer: ${plan.trainerName}</p>
                        <p>Price: $${plan.price}</p>
                        <a href="plan.html?id=${plan.id}"><button>View Plan</button></a>
                    </div>
                `).join('');
            });
    }
});
