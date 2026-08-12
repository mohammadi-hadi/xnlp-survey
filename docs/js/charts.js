// XNLP Survey - Charts and Visualizations
// Unified Design System (mohammadi.cv)

// Color palette matching CSS variables
const colors = {
    primary: '#2563eb',
    primaryDark: '#1d4ed8',
    secondary: '#3b82f6',
    accent: '#60a5fa',
    textPrimary: '#1e293b',
    textSecondary: '#64748b',
    // Domain colors
    medicine: '#dc2626',
    finance: '#16a34a',
    social: '#ca8a04',
    crm: '#9333ea',
    reviews: '#0891b2',
    hr: '#ea580c',
    chatbots: '#db2777'
};

// Chart.js global defaults
Chart.defaults.font.family = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";
Chart.defaults.color = colors.textSecondary;

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Animate statistics counters
    animateCounters();

    // Initialize charts
    initDomainChart();
});

// Animate counter numbers
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-target');
                const increment = target / speed;

                const updateCount = () => {
                    const count = +counter.innerText;
                    if (count < target) {
                        counter.innerText = Math.ceil(count + increment);
                        setTimeout(updateCount, 10);
                    } else {
                        counter.innerText = target + '+';
                    }
                };

                updateCount();
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

// Domain distribution bar chart
function initDomainChart() {
    const ctx = document.getElementById('domainChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Medicine', 'Finance', 'Systematic Reviews', 'CRM', 'Chatbots', 'Social Science', 'HR', 'Other'],
            datasets: [{
                label: 'Number of Papers',
                data: [26, 22, 14, 31, 17, 29, 18, 34],
                backgroundColor: [
                    colors.medicine,
                    colors.finance,
                    colors.reviews,
                    colors.crm,
                    colors.chatbots,
                    colors.social,
                    colors.hr,
                    '#9ca3af'
                ],
                borderRadius: 6,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: colors.textPrimary,
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    padding: 12,
                    cornerRadius: 8,
                    titleFont: { size: 14, weight: 600 },
                    bodyFont: { size: 13 }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)',
                        drawBorder: false
                    },
                    ticks: {
                        font: { size: 12 },
                        color: colors.textSecondary
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: { size: 11 },
                        color: colors.textSecondary,
                        maxRotation: 45,
                        minRotation: 45
                    }
                }
            }
        }
    });
}



// Copy BibTeX citation
function copyBibtex() {
    const bibtex = document.getElementById('bibtex').innerText;
    const btn = document.querySelector('.copy-btn');

    navigator.clipboard.writeText(bibtex).then(() => {
        btn.textContent = 'Copied!';
        btn.classList.add('copied');

        setTimeout(() => {
            btn.textContent = 'Copy';
            btn.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}
