
// ==========================================
// CLOUDPULSE - INFRASTRUCTURE MONITOR
// ==========================================

// Simulated server data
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
const serverCount = document.getElementById("serverCount");
const serverTable = document.getElementById("serverTable");
const serverSearch = document.getElementById("serverSearch");
const statusFilter = document.getElementById("statusFilter");
const noResults = document.getElementById("noResults");

// Determine server status
function getServerStatus(server) {
    return server.cpu > 80 || server.memory > 85
        ? "Warning"
        : "Healthy";
}

// Calculate average utilization
function calculateAverage(key) {
    const total = servers.reduce(
        (sum, server) => sum + server[key], 0
    );

    return Math.round(total / servers.length);
}

// Display server information
function renderServers() {
    const searchTerm = serverSearch.value.trim().toLowerCase();
    const selectedStatus = statusFilter.value;

    const filteredServers = servers.filter(server => {
        const matchesSearch =
            server.name.toLowerCase().includes(searchTerm) ||
            server.region.toLowerCase().includes(searchTerm);

        const matchesStatus =
            selectedStatus === "All" ||
            getServerStatus(server) === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    serverTable.innerHTML = "";

    filteredServers.forEach(server => {
        const status = getServerStatus(server);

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

    noResults.hidden = filteredServers.length !== 0;
}

// Update dashboard statistics
function updateStatistics() {
    cpuValue.textContent = calculateAverage("cpu") + "%";
    memoryValue.textContent = calculateAverage("memory") + "%";
    serverCount.textContent = String(servers.length).padStart(2, "0");
}

// Initial chart history
const labels = ["-15s", "-12s", "-9s", "-6s", "-3s", "Now"];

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

// Listen for search and filter changes
serverSearch.addEventListener("input", renderServers);
statusFilter.addEventListener("change", renderServers);

// Generate simulated metric updates
function updateMetrics() {
    servers.forEach(server => {

        // Randomly adjust CPU between -5 and +5
        server.cpu = Math.max(
            5,
            Math.min(
                95,
                server.cpu + Math.floor(Math.random() * 11) - 5
            )
        );

        // Randomly adjust memory between -3 and +3
        server.memory = Math.max(
            10,
            Math.min(
                95,
                server.memory + Math.floor(Math.random() * 7) - 3
            )
        );
    });

    // Refresh statistics and server table
    updateStatistics();
    renderServers();

    // Calculate average metrics
    const averageCPU = calculateAverage("cpu");
    const averageMemory = calculateAverage("memory");

    // Keep a rolling six-point chart history
    resourceChart.data.labels.push("Now");
    resourceChart.data.labels.shift();

    resourceChart.data.datasets[0].data.push(averageCPU);
    resourceChart.data.datasets[0].data.shift();

    resourceChart.data.datasets[1].data.push(averageMemory);
    resourceChart.data.datasets[1].data.shift();

    // Redraw chart
    resourceChart.update();
}

// Initial dashboard rendering
updateStatistics();
renderServers();

// Update every 3 seconds
setInterval(updateMetrics, 3000);

console.log("CloudPulse monitoring dashboard initialized.");
