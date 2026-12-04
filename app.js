
// ==========================================
// CLOUDPULSE - INFRASTRUCTURE MONITOR
// ==========================================

// Demo server data
const servers = [
    { name: "web-server-01", region: "Mumbai", cpu: 32, memory: 58 },
    { name: "web-server-02", region: "Singapore", cpu: 45, memory: 62 },
    { name: "api-server-01", region: "Mumbai", cpu: 68, memory: 75 },
    { name: "api-server-02", region: "Frankfurt", cpu: 29, memory: 49 },
    { name: "database-01", region: "Singapore", cpu: 52, memory: 71 },
    { name: "database-02", region: "Frankfurt", cpu: 38, memory: 55 },
    { name: "cache-server-01", region: "Mumbai", cpu: 21, memory: 40 },
    { name: "backup-server-01", region: "Singapore", cpu: 74, memory: 83 }
];

// Get HTML elements
const cpuValue = document.getElementById("cpuValue");
const memoryValue = document.getElementById("memoryValue");
const serverTable = document.getElementById("serverTable");

// Calculate average utilization
function calculateAverage(key) {
    const total = servers.reduce((sum, server) => sum + server[key], 0);
    return Math.round(total / servers.length);
}

// Display server information
function renderServers() {
    serverTable.innerHTML = "";

    servers.forEach(server => {
        const status = server.cpu > 80 || server.memory > 85
            ? "Warning"
            : "Healthy";

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${server.name}</td>
            <td>${server.region}</td>
            <td>${server.cpu}%</td>
            <td>${server.memory}%</td>
            <td>
                <span class="status ${status === "Warning" ? "warning" : ""}">
                    ${status}
                </span>
            </td>
        `;

        serverTable.appendChild(row);
    });
}

// Update dashboard statistics
function updateStatistics() {
    cpuValue.textContent = calculateAverage("cpu") + "%";
    memoryValue.textContent = calculateAverage("memory") + "%";
}

// Prepare chart data
const labels = ["-25s", "-20s", "-15s", "-10s", "-5s", "Now"];

const cpuHistory = [38, 42, 39, 45, 41, 43];
const memoryHistory = [59, 61, 60, 63, 62, 64];

// Create performance chart
const chartContext = document
    .getElementById("resourceChart")
    .getContext("2d");

const resourceChart = new Chart(chartContext, {
    type: "line",

    data: {
        labels: labels,

        datasets: [
            {
                label: "CPU Usage",
                data: cpuHistory,
                borderColor: "#5798f5",
                backgroundColor: "rgba(87, 152, 245, 0.12)",
                fill: true,
                tension: 0.4
            },
            {
                label: "Memory Usage",
                data: memoryHistory,
                borderColor: "#32d69a",
                backgroundColor: "rgba(50, 214, 154, 0.08)",
                fill: true,
                tension: 0.4
            }
        ]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                labels: {
                    color: "#8998ad"
                }
            }
        },

        scales: {
            x: {
                ticks: { color: "#8998ad" },
                grid: { color: "#263449" }
            },

            y: {
                min: 0,
                max: 100,
                ticks: { color: "#8998ad" },
                grid: { color: "#263449" }
            }
        }
    }
});

// Generate simulated metric updates
function updateMetrics() {

    servers.forEach(server => {

        // Randomly adjust metrics slightly
        server.cpu = Math.max(
            5,
            Math.min(95, server.cpu + Math.floor(Math.random() * 11) - 5)
        );

        server.memory = Math.max(
            10,
            Math.min(95, server.memory + Math.floor(Math.random() * 7) - 3)
        );
    });

    // Refresh dashboard
    updateStatistics();
    renderServers();

    // Update chart
    const averageCPU = calculateAverage("cpu");
    const averageMemory = calculateAverage("memory");

    resourceChart.data.labels.push("Now");
    resourceChart.data.labels.shift();

    resourceChart.data.datasets[0].data.push(averageCPU);
    resourceChart.data.datasets[0].data.shift();

    resourceChart.data.datasets[1].data.push(averageMemory);
    resourceChart.data.datasets[1].data.shift();

    resourceChart.update();
}

// Initial dashboard rendering
updateStatistics();
renderServers();

// Refresh every 3 seconds
setInterval(updateMetrics, 3000);

console.log("CloudPulse monitoring dashboard initialized.");
