document.addEventListener('DOMContentLoaded', () => {
    
    // --- Chart.js Configuration ---
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Inter', sans-serif";

    // Risk Doughnut Chart
    const ctxRisk = document.getElementById('riskDoughnutChart').getContext('2d');
    let riskChart = new Chart(ctxRisk, {
        type: 'doughnut',
        data: {
            labels: ['Low Risk', 'High Risk'],
            datasets: [{
                data: [85, 15],
                backgroundColor: ['#10b981', '#ef4444'],
                borderWidth: 0,
                cutout: '80%'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#151b2b',
                    titleColor: '#f8fafc',
                    bodyColor: '#f8fafc',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1
                }
            }
        }
    });

    // Volume Bar Chart
    const ctxVol = document.getElementById('volumeBarChart').getContext('2d');
    let volumeChart = new Chart(ctxVol, {
        type: 'bar',
        data: {
            labels: ['12am', '4am', '8am', '12pm', '4pm', '8pm'],
            datasets: [{
                label: 'Transactions',
                data: [120, 45, 300, 500, 350, 200],
                backgroundColor: 'rgba(59, 130, 246, 0.8)',
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { display: false },
                x: {
                    grid: { display: false, drawBorder: false }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });

    // --- Form Handling & AI Simulation ---
    const form = document.getElementById('fraudCheckForm');
    const submitBtn = document.getElementById('checkFraudBtn');
    const resultContent = document.getElementById('resultContent');
    const tableBody = document.getElementById('transactionsTableBody');

    // Default datetime to now
    document.getElementById('txTime').value = new Date().toISOString().slice(0, 16);

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Change button state
        const originalBtnHtml = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Analyzing...';
        submitBtn.disabled = true;

        // Show analyzing state in result card
        resultContent.innerHTML = `
            <div class="placeholder-text">
                <i class="ph ph-spinner ph-spin"></i>
                <p>AI models evaluating transaction patterns...</p>
            </div>
        `;

        // Gather data
        const txAmount = parseFloat(document.getElementById('txAmount').value);
        const txType = document.getElementById('txType').value;
        const txReceiver = document.getElementById('txReceiver').value;
        const txLocation = document.getElementById('txLocation').value;
        const txIp = document.getElementById('txIp').value;
        
        // Simulate network delay and AI processing
        setTimeout(() => {
            const result = simulateAIFraudLogic(txAmount, txLocation, txReceiver, txIp);
            
            // Build Result UI
            const isFraud = result.score > 70;
            const statusClass = isFraud ? 'alert' : 'safe';
            const statusText = isFraud ? 'High Fraud Risk Detected' : 'Transaction Safe';
            const iconClass = isFraud ? 'ph-warning-circle' : 'ph-check-circle';
            
            resultContent.innerHTML = `
                <div class="score-result">
                    <div class="circular-score ${statusClass}" style="${isFraud ? 'animation: pulse-red 2s infinite;' : ''}">
                        ${result.score}%
                    </div>
                    <div class="result-status ${statusClass}">
                        <i class="ph-fill ${iconClass}"></i> ${statusText}
                    </div>
                    <div class="result-details">
                        ${result.flags.map(flag => `<span class="pill">${flag}</span>`).join('')}
                    </div>
                </div>
            `;

            // Append to table
            const newRowHtml = `
                <tr>
                    <td>#TX-${Math.floor(Math.random() * 90000) + 10000}</td>
                    <td>${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
                    <td>$${txAmount.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                    <td>${txLocation}</td>
                    <td><span class="score-badge ${isFraud ? 'high' : 'low'}">${result.score}%</span></td>
                    <td><span class="status-badge ${statusClass}"><i class="ph-fill ${iconClass}"></i> ${isFraud ? 'Fraud' : 'Safe'}</span></td>
                    <td><button class="icon-btn-small"><i class="ph ph-eye"></i></button></td>
                </tr>
            `;
            tableBody.insertAdjacentHTML('afterbegin', newRowHtml);

            // Update Chart Data slightly to simulate dynamic changes
            if(isFraud) {
                riskChart.data.datasets[0].data[1] += 1;
            } else {
                riskChart.data.datasets[0].data[0] += 1;
            }
            riskChart.update();

            // Reset button
            submitBtn.innerHTML = originalBtnHtml;
            submitBtn.disabled = false;
            
        }, 1500); // 1.5s delay
    });

    // Simple robust simulation logic
    function simulateAIFraudLogic(amount, location, receiver, ip) {
        let score = Math.floor(Math.random() * 20) + 5; // Base 5-25%
        let flags = ['IP match valid', 'Device Trusted'];

        // Simple hardcoded rules for demo purposes
        if (amount > 10000) {
            score += 40;
            flags.push('Unusually High Amount');
        }
        
        const suspiciousLocations = ['russia', 'nigeria', 'north korea', 'moscow', 'lagos'];
        if (suspiciousLocations.some(loc => location.toLowerCase().includes(loc))) {
            score += 35;
            flags.push('High-risk Jurisdiction');
        }

        if (receiver.includes('CRYPTO') || receiver.includes('VPN')) {
            score += 20;
            flags.push('Receiver flagged entity');
        }

        // Cap at 99
        score = Math.min(score, 99);

        // Filter out good flags if high risk
        if (score > 70) {
            flags = flags.filter(flag => !['IP match valid', 'Device Trusted'].includes(flag));
            if(!flags.includes('Suspicious Routing')) flags.push('Suspicious Routing');
        }

        return { score, flags };
    }
});
