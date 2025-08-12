// Global variables
let bondingCurveChart, traditionalChart;
let currentScenario = {
    stakeAmount: 0.00025,
    stakeCurrency: 'ETH',
    followers: 1000,
    followerStake: 0.00025,
    followerCurrency: 'ETH',
    curveSlope: 0.001
};

// Constants
const MIN_STAKE = 0.00025;
const STARTING_PRICE = 1.0; // 1 TRUST = 1 ETH initially
const ETH_TO_TRUST_RATIO = 1.0;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeCharts();
    loadWinningExample(); // Auto-load winning example first
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Input change listeners
    document.getElementById('stakeAmount').addEventListener('input', updateScenario);
    document.getElementById('stakeCurrency').addEventListener('change', updateScenario);
    document.getElementById('followers').addEventListener('input', updateScenario);
    document.getElementById('followerStake').addEventListener('input', updateScenario);
    document.getElementById('followerCurrency').addEventListener('change', updateScenario);
    document.getElementById('curveSlope').addEventListener('input', updateScenario);
}

// Update current scenario from inputs
function updateScenario() {
    currentScenario.stakeAmount = parseFloat(document.getElementById('stakeAmount').value);
    currentScenario.stakeCurrency = document.getElementById('stakeCurrency').value;
    currentScenario.followers = parseInt(document.getElementById('followers').value);
    currentScenario.followerStake = parseFloat(document.getElementById('followerStake').value);
    currentScenario.followerCurrency = document.getElementById('followerCurrency').value;
    currentScenario.curveSlope = parseFloat(document.getElementById('curveSlope').value);
}

// Initialize charts
function initializeCharts() {
    // Bonding curve chart
    const bondingCtx = document.getElementById('bondingCurveChart').getContext('2d');
    bondingCurveChart = new Chart(bondingCtx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Share Price',
                data: [],
                borderColor: '#ffffff',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Total Staked (ETH)',
                        color: '#cccccc'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#cccccc'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Price per Share (TRUST)',
                        color: '#cccccc'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#cccccc'
                    }
                }
            }
        }
    });

    // Traditional chart
    const traditionalCtx = document.getElementById('traditionalChart').getContext('2d');
    traditionalChart = new Chart(traditionalCtx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Price',
                data: [],
                borderColor: '#ffffff',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderWidth: 3,
                fill: false,
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Time',
                        color: '#cccccc'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#cccccc'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Price (TRUST)',
                        color: '#cccccc'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#cccccc'
                    }
                }
            }
        }
    });
}

// Exponential bonding curve formula: P(s) = slope × (s + offset)²
function calculatePrice(supply, slope, offset = 0) {
    return slope * Math.pow(supply + offset, 2);
}

// Calculate shares from stake amount
function calculateShares(stakeAmount, currentPrice) {
    return stakeAmount / currentPrice;
}

// Load winning example
function loadWinningExample() {
    document.getElementById('stakeAmount').value = '0.00025';
    document.getElementById('stakeCurrency').value = 'ETH';
    document.getElementById('followers').value = '1000';
    document.getElementById('followerStake').value = '0.00025';
    document.getElementById('followerCurrency').value = 'ETH';
    document.getElementById('curveSlope').value = '0.001';
    
    updateScenario();
    calculateResults();
}

// Load losing example
function loadLosingExample() {
    document.getElementById('stakeAmount').value = '0.00025';
    document.getElementById('stakeCurrency').value = 'ETH';
    document.getElementById('followers').value = '0';
    document.getElementById('followerStake').value = '0.00025';
    document.getElementById('followerCurrency').value = 'ETH';
    document.getElementById('curveSlope').value = '0.001';
    
    updateScenario();
    calculateResults();
}

// Calculate and display results
function calculateResults() {
    updateScenario();
    
    const { stakeAmount, followers, followerStake, curveSlope } = currentScenario;
    
    // Calculate initial price (when no one has staked)
    const initialPrice = calculatePrice(0, curveSlope);
    
    // Calculate price after your stake
    const totalStakedAfterYou = stakeAmount;
    const priceAfterYou = calculatePrice(totalStakedAfterYou, curveSlope);
    
    // Calculate shares you get
    const sharesBought = calculateShares(stakeAmount, initialPrice);
    
    // Calculate final price after all followers
    const totalStakedAfterFollowers = totalStakedAfterYou + (followers * followerStake);
    const finalPrice = calculatePrice(totalStakedAfterFollowers, curveSlope);
    
    // Calculate sale value
    const saleValue = sharesBought * finalPrice;
    
    // Calculate profit/loss
    const profitLoss = saleValue - stakeAmount;
    
    // Update UI
    document.getElementById('initialPrice').textContent = `${initialPrice.toFixed(4)} TRUST`;
    document.getElementById('finalPrice').textContent = `${finalPrice.toFixed(4)} TRUST`;
    document.getElementById('sharesBought').textContent = sharesBought.toFixed(6);
    document.getElementById('totalCost').textContent = `${stakeAmount.toFixed(6)} ETH`;
    document.getElementById('saleValue').textContent = `${saleValue.toFixed(6)} ETH`;
    
    const profitLossElement = document.getElementById('profitLoss');
    profitLossElement.textContent = `${profitLoss >= 0 ? '+' : ''}${profitLoss.toFixed(6)} ETH`;
    
    // Update profit/loss styling
    profitLossElement.className = 'value ' + (profitLoss >= 0 ? 'positive' : 'negative');
    
    // Update charts
    updateCharts();
    
    // Update PnL card for sharing
    updatePnLCard();
}

// Update charts with new data
function updateCharts() {
    const { stakeAmount, followers, followerStake, curveSlope } = currentScenario;
    
    // Generate data points for bonding curve
    const maxSupply = (stakeAmount + (followers * followerStake)) * 1.2; // 20% buffer
    const stepSize = maxSupply / 100;
    
    const bondingLabels = [];
    const bondingData = [];
    
    for (let supply = 0; supply <= maxSupply; supply += stepSize) {
        bondingLabels.push(supply.toFixed(6));
        bondingData.push(calculatePrice(supply, curveSlope));
    }
    
    // Update bonding curve chart
    bondingCurveChart.data.labels = bondingLabels;
    bondingCurveChart.data.datasets[0].data = bondingData;
    bondingCurveChart.update();
    
    // Generate data for traditional chart (time-based)
    const traditionalLabels = ['Initial', 'After You', 'After Followers'];
    const traditionalData = [
        calculatePrice(0, curveSlope),
        calculatePrice(stakeAmount, curveSlope),
        calculatePrice(stakeAmount + (followers * followerStake), curveSlope)
    ];
    
    // Update traditional chart
    traditionalChart.data.labels = traditionalLabels;
    traditionalChart.data.datasets[0].data = traditionalData;
    traditionalChart.update();
}

// Show bonding curve chart
function showBondingCurve() {
    document.getElementById('bondingCurveChart').style.display = 'block';
    document.getElementById('traditionalChart').style.display = 'none';
    
    // Update button states
    document.querySelectorAll('.chart-toggle').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// Show traditional chart
function showTraditionalChart() {
    document.getElementById('bondingCurveChart').style.display = 'none';
    document.getElementById('traditionalChart').style.display = 'block';
    
    // Update button states
    document.querySelectorAll('.chart-toggle').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// Update PnL card for sharing
function updatePnLCard() {
    const { stakeAmount, followers } = currentScenario;
    const profitLoss = parseFloat(document.getElementById('profitLoss').textContent);
    
    document.getElementById('pnlStake').textContent = `${stakeAmount.toFixed(6)} ETH`;
    document.getElementById('pnlFollowers').textContent = followers.toLocaleString();
    document.getElementById('pnlProfitLoss').textContent = `${profitLoss >= 0 ? '+' : ''}${profitLoss.toFixed(6)} ETH`;
    
    // Update styling
    const pnlProfitLossElement = document.getElementById('pnlProfitLoss');
    pnlProfitLossElement.style.color = profitLoss >= 0 ? '#00ff88' : '#ff4444';
}

// Share scenario
function shareScenario() {
    document.getElementById('shareModal').style.display = 'block';
}

// Close share modal
function closeShareModal() {
    document.getElementById('shareModal').style.display = 'none';
}

// Copy to clipboard
function copyToClipboard() {
    // Create a canvas element to convert the PnL card to an image
    const pnlCard = document.getElementById('pnlCard');
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = pnlCard.offsetWidth;
    canvas.height = pnlCard.offsetHeight;
    
    // Convert HTML to canvas (simplified approach)
    // In a real implementation, you'd use html2canvas or similar library
    
    // For now, just copy the text data
    const shareText = `🚀 Intuition Bonding Curve Result\n\n` +
                     `Stake: ${document.getElementById('pnlStake').textContent}\n` +
                     `Followers: ${document.getElementById('pnlFollowers').textContent}\n` +
                     `Profit/Loss: ${document.getElementById('pnlProfitLoss').textContent}\n\n` +
                     `Try the simulator: [URL]`;
    
    navigator.clipboard.writeText(shareText).then(() => {
        alert('Copied to clipboard! Share this on X or other platforms.');
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = shareText;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        alert('Copied to clipboard! Share this on X or other platforms.');
    });
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('shareModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}
