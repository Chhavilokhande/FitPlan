document.addEventListener('DOMContentLoaded', function() {
    var planForm = document.getElementById('planForm');
    var plansContainer = document.getElementById('plansContainer');

    // Function to fetch trainer's plans
    function loadPlans() {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', 'http://localhost:3000/trainer/plans', true);
        xhr.setRequestHeader('Authorization', 'Bearer ' + localStorage.getItem('token'));
        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4) {
                if (xhr.status === 200) {
                    var plans = JSON.parse(xhr.responseText);
                    displayPlans(plans);
                } else {
                    console.error('Failed to load plans');
                }
            }
        };
        xhr.send();
    }

    // Function to display plans
    function displayPlans(plans) {
        if (!plansContainer) return;
        plansContainer.innerHTML = '';
        for (var i = 0; i < plans.length; i++) {
            var plan = plans[i];
            var div = document.createElement('div');
            div.className = 'plan-card';
            div.innerHTML = '<h3>' + plan.title + '</h3>' +
                            '<p>' + plan.description + '</p>' +
                            '<p>Price: $' + plan.price + '</p>' +
                            '<p>Duration: ' + plan.duration_days + ' days</p>' +
                            '<button onclick="editPlan(' + plan.id + ')">Edit</button>' +
                            '<button onclick="deletePlan(' + plan.id + ')">Delete</button>';
            plansContainer.appendChild(div);
        }
    }

    // Add new plan
    if (planForm) {
        planForm.addEventListener('submit', function(e) {
            e.preventDefault();
            var title = document.getElementById('title').value.trim();
            var description = document.getElementById('description').value.trim();
            var price = document.getElementById('price').value.trim();
            var duration = document.getElementById('duration').value.trim();

            var xhr = new XMLHttpRequest();
            xhr.open('POST', 'http://localhost:3000/trainer/plans', true);
            xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
            xhr.setRequestHeader('Authorization', 'Bearer ' + localStorage.getItem('token'));
            xhr.onreadystatechange = function() {
                if (xhr.readyState === 4) {
                    if (xhr.status === 200) {
                        alert('Plan added successfully!');
                        loadPlans();
                        planForm.reset();
                    } else {
                        alert('Failed to add plan');
                    }
                }
            };
            xhr.send(JSON.stringify({ title: title, description: description, price: price, duration_days: duration }));
        });
    }

    // Edit plan (dummy function, you can implement popup or redirect)
    window.editPlan = function(planId) {
        alert('Edit plan ' + planId + ' functionality not implemented yet.');
    };

    // Delete plan
    window.deletePlan = function(planId) {
        if (!confirm('Are you sure you want to delete this plan?')) return;
        var xhr = new XMLHttpRequest();
        xhr.open('DELETE', 'http://localhost:3000/trainer/plans/' + planId, true);
        xhr.setRequestHeader('Authorization', 'Bearer ' + localStorage.getItem('token'));
        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4) {
                if (xhr.status === 200) {
                    alert('Plan deleted successfully!');
                    loadPlans();
                } else {
                    alert('Failed to delete plan');
                }
            }
        };
        xhr.send();
    };

    // Load plans on page load
    loadPlans();
});

