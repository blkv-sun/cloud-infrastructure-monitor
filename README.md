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
- Searchable and filterable server records
- Individual server details panel
- Warning and recovery notifications
- Persistent alert history using Local Storage
- Responsive dashboard interface
- Docker containerization using Nginx
- Automated CI workflow using GitHub Actions

## Technologies Used

- HTML5 – dashboard structure
- CSS3 – styling and responsive layout
- JavaScript – metric updates and dashboard functionality
- Chart.js – data visualization
- Docker – application containerization
- Nginx – serving the dashboard inside the container
- Git and GitHub – version control and source code management
- GitHub Actions – continuous integration
- GitHub Pages – website deployment

## How It Works

CloudPulse currently uses simulated server data for demonstration purposes.

JavaScript stores sample server information and periodically updates the displayed CPU and memory values. The dashboard recalculates overview statistics and refreshes charts to demonstrate how infrastructure metrics can be visualized.

**Note:** This version does not connect to actual cloud servers or collect real infrastructure telemetry.

## Docker Containerization

CloudPulse can be packaged and run inside a Docker container using Nginx.

### Build the Docker image

```bash
docker build -t cloudpulse .
```

### Run the container

```bash
docker run -d -p 8080:80 --name cloudpulse-app cloudpulse
```

### Access the dashboard

Open `http://localhost:8080` in your browser.

### Container management

```bash
docker ps
docker stop cloudpulse-app
docker start cloudpulse-app
```

## GitHub Actions – Continuous Integration

CloudPulse uses GitHub Actions to automate basic project validation whenever code is pushed to the `main` branch or a pull request targets it.

The CI workflow:

1. Checks out the repository.
2. Verifies that the required project files exist.
3. Builds the Docker image to validate the Dockerfile.

The workflow is defined in `.github/workflows/ci.yml`.

## Project Structure

```text
cloud-infrastructure-monitor/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── index.html
├── style.css
├── app.js
├── Dockerfile
└── README.md
```

## Run Locally

1. Clone the repository:

```bash
git clone https://github.com/blkv-sun/cloud-infrastructure-monitor.git
```

2. Open the project folder.
3. Open `index.html` in your browser.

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

## DevOps Workflow

```mermaid
flowchart TD
    A[Developer changes code] --> B[Git Commit]
    B --> C[Push to GitHub]
    C --> D[GitHub Actions CI]
    D --> E[Check project files]
    E --> F[Build Docker image]
    F --> G[CI validation complete]
```

## Future Improvements

- Integration with real cloud infrastructure metrics
- Cloud-based deployment
- Historical performance data
- Advanced monitoring and alerting

## Author

Kaviyavarshini B L

GitHub: [blkv-sun](https://github.com/blkv-sun)