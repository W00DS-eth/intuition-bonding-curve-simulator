# Intuition Bonding Curve Simulator

An interactive tool to visualize and understand how Intuition's exponential bonding curves work, showing the potential profits from early staking.

## Features

- **Two Auto-Load Examples**: 
  - 🚀 **Winning Scenario**: Stake 0.00025 ETH, 1000 others join, see significant profit
  - 📉 **Losing Scenario**: Stake 0.00025 ETH, no followers, see small loss

- **Interactive Controls**: Customize stake amounts, number of followers, and curve parameters
- **Real-Time Calculations**: See profit/loss updates as you adjust parameters
- **Dual Chart Views**: 
  - Bonding Curve: Shows price vs. total staked
  - Traditional Chart: Shows price progression over time
- **Share Functionality**: Generate shareable PnL cards for social media

## How It Works

The simulator uses Intuition's exponential bonding curve formula: **P(s) = slope × (s + offset)²**

- **Early stakers** get shares at lower prices
- **Late stakers** pay much higher prices due to the exponential curve
- This creates profit opportunities for those who stake early on promising data

## Getting Started

1. **Open `index.html`** in a modern web browser
2. **Try the preset examples** first to understand the concept
3. **Customize parameters** to explore different scenarios
4. **View charts** to visualize the bonding curve behavior
5. **Share results** using the share button

## Default Values

- **Minimum Stake**: 0.00025 ETH
- **Starting Price**: 1 TRUST = 1 ETH
- **Curve Slope**: 0.001 (adjustable)
- **No Fees**: Currently set to 0% (may change in future)

## Technical Details

- Built with vanilla HTML, CSS, and JavaScript
- Uses Chart.js for visualizations
- Responsive design for mobile and desktop
- Monochromatic design matching Intuition's aesthetic

## File Structure

```
intuition-bonding-curve-simulator/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Usage Examples

### Winning Scenario
- You stake: 0.00025 ETH (minimum)
- 1000 others stake: 0.00025 ETH each
- Result: Significant profit due to exponential price increase

### Losing Scenario  
- You stake: 0.00025 ETH (minimum)
- No one follows
- Result: Small loss (mostly due to no price appreciation)

## Customization

- **Stake Amount**: Adjust your initial investment
- **Followers**: Change how many people join after you
- **Follower Stake**: Modify how much each follower invests
- **Curve Slope**: Tune the exponential curve steepness

## Future Enhancements

- Integration with actual Intuition protocol data
- More bonding curve types (sigmoid, custom curves)
- Fee calculations and slashing scenarios
- Advanced analytics and historical data

## Browser Compatibility

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## License

This simulator is created for educational and demonstration purposes related to the Intuition Network.
