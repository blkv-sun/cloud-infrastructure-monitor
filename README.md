# CloudPulse – Cloud Infrastructure Monitoring Dashboard

CloudPulse is a web-based infrastructure monitoring dashboard designed to display important server performance metrics in one place.

The dashboard provides a visual overview of server health through CPU usage, memory utilization, uptime, and performance charts.

## Live Demo

[View CloudPulse](https://blkv-sun.github.io/cloud-infrastructure-monitor/)

## Features

- Dashboard overview of 8 sample servers
- CPU utilization monitoring
- Memory usage monitoring
- Server uptime display
- Interactive performance charts using Chart.js
- Dynamic metric updates using JavaScript
- Responsive dashboard interface

## Technologies Used

- HTML5 – dashboard structure
- CSS3 – styling and responsive layout
- JavaScript – metric updates and dashboard functionality
- Chart.js – data visualization
- Git and GitHub – version control and source code management
- GitHub Pages – website deployment

## How It Works

CloudPulse currently uses simulated server data for demonstration purposes.

JavaScript stores sample server information and periodically updates the displayed CPU and memory values. The dashboard recalculates the overview statistics and refreshes the charts to demonstrate how infrastructure metrics can be visualized.

**Note:** This version does not connect to actual cloud servers or collect real infrastructure telemetry.

## Project Structure

```text
cloud-infrastructure-monitor/
│
├── index.html
├── style.css
├── app.js
└── README.md
```

## Run Locally

1. Clone the repository:

   `git clone https://github.com/blkv-sun/cloud-infrastructure-monitor.git`

2. Open the project folder.

3. Open `index.html` in your browser.

## Future Improvements

- Integration with real cloud infrastructure metrics
- Server health status indicators
- Search and filtering for servers
- Metric threshold alerts
- Historical performance data

## Author

Kaviyavarshini B L

GitHub: [blkv-sun](https://github.com/blkv-sun)

## System Architecture

```mermaid
flowchart TD
    A[User opens CloudPulse] --> B[Web Browser]
    B --> C[index.html]
    C --> D[style.css]
    C --> E[app.js]
    E --> F[Simulated Server Data]
    E --> G[Metric Calculations]
    G --> H[Chart.js]
    H --> I[Dashboard Charts]
    G --> J[Dashboard Statistics]
    J --> K[Server Table and Status]
```

The browser loads the HTML structure and CSS styling. JavaScript manages simulated server data, calculates dashboard statistics, and sends chart data to Chart.js for visualization.