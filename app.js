
// ==========================================
// CLOUDPULSE - INFRASTRUCTURE MONITOR
// ==========================================

// Simulated server data
const servers = [
    { name: "web-server-01", region: "Mumbai", cpu: 32, memory: 58, uptime: 99.98 },
    { name: "web-server-02", region: "Singapore", cpu: 45, memory: 62, uptime: 99.95 },
    { name: "api-server-01", region: "Mumbai", cpu: 68, memory: 75, uptime: 99.82 },
    { name: "api-server-02", region: "Frankfurt", cpu: 29, memory: 49, uptime: 99.99 },
    { name: "database-01", region: "Singapore", cpu: 52, memory: 71, uptime: 99.91 },
    { name: "database-02", region: "Frankfurt", cpu: 38, memory: 55, uptime: 99.97 },
    { name: "cache-server-01", region: "Mumbai", cpu: 21, memory: 40, uptime: 99.99 },
    { name: "backup-server-01", region: "Singapore", cpu: 74, memory: 83, uptime: 99.75 }
];

// ==========================================
// HTML ELEMENTS
// ==========================================

const cpuValue = document.getElementById("cpuValue");
const memoryValue = document.getElementById("memoryValue");
const serverCount = document.getElementById("serverCount");
const systemUptime = document.getElementById("systemUptime");

const serverTable = document.getElementById("serverTable");
const serverSearch = document.getElementById("serverSearch");
const statusFilter = document.getElementById("statusFilter");
const noResults = document.getElementById("noResults");

const alertHistoryTable = document.getElementById("alertHistoryTable");
const alertCount = document.getElementById("alertCount");
const emptyAlertHistory = document.getElementById("emptyAlertHistory");
const clearAlertsButton = document.getElementById("clearAlerts");

// Server Details elements
const serverDetails = document.getElementById("serverDetails");
const closeServerDetails = document.getElementById("closeServerDetails");

const detailName = document.getElementById("detailName");
const detailRegion = document.getElementById("detailRegion");
const detailCpu = document.getElementById("detailCpu");
const detailMemory = document.getElementById("detailMemory");
const detailUptime = document.getElementById("detailUptime");
const detailStatus = document.getElementById("detailStatus");

let selectedServer = null;

// ==========================================
// ALERT NOTIFICATION SYSTEM
// ==========================================

const alertContainer = document.createElement("div");
alertContainer.id = "alertContainer";
document.body.appendChild(alertContainer);

const alertStyles = document.createElement("style");

alertStyles.textContent = `
    #alertContainer {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: min(340px, calc(100vw - 40px));
    }

    .cloud-alert {
        background: #172438;
        border: 1px solid #263449;
        border-left: 4px solid #f5a623;
        border-radius: 10px;
        padding: 15px;
        color: #ffffff;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
        animation: alertSlideIn 0.3s ease;
        font-family: inherit;
    }

    .cloud-alert.recovery {
        border-left-color: #32d69a;
    }

    .cloud-alert strong {
        display: block;
        margin-bottom: 6px;
        font-size: 13px;
    }

    .cloud-alert p {
        color: #aab8ca;
        font-size: 12px;
        margin: 0;
        line-height: 1.5;
    }

    @keyframes alertSlideIn {
        from {
            opacity: 0;
            transform: translateX(20px);
        }

        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    .server-details-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 16px;
        margin-top: 20px;
    }

    .detail-item {
        background: #172438;
        border: 1px solid #263449;
        border-radius: 10px;
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 9px;
    }

    .detail-item span {
        color: #8998ad;
        font-size: 12px;
    }

    .detail-item strong {
        color: #ffffff;
        font-size: 16px;
    }

    #serverDetails {
        margin-top: 24px;
    }

    #serverDetails[hidden] {
        display: none;
    }

    #closeServerDetails {
        cursor: pointer;
    }

    #serverTable tr {
        cursor: pointer;
    }

    #serverTable tr:hover {
        background: rgba(87, 152, 245, 0.08);
    }
`;

document.head.appendChild(alertStyles);

// ==========================================
// ALERT HISTORY - PERSISTENT STORAGE
// ==========================================

const STORAGE_KEY = "cloudPulseAlertHistory";

let alertHistory = [];

try {
    const savedHistory = localStorage.getItem(STORAGE_KEY);

    if (savedHistory) {
        const parsedHistory = JSON.parse(savedHistory);

        if (Array.isArray(parsedHistory)) {
            alertHistory = parsedHistory.slice(0, 50);
        }
    }
} catch (error) {
    console.error("Could not load alert history:", error);
    alertHistory = [];
}

// Save alerts in browser storage
function saveAlertHistory() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(alertHistory)
        );
    } catch (error) {
        console.error("Could not save alert history:", error);
    }
}

// Record a new event
function recordAlert(type, serverName, details) {
    const timestamp = new Date();

    alertHistory.unshift({
        type,
        serverName,
        details,
        timestamp: timestamp.toLocaleTimeString(),
        date: timestamp.toLocaleDateString()
    });

    alertHistory = alertHistory.slice(0, 50);

    saveAlertHistory();
    renderAlertHistory();
}

// Display alert history
function renderAlertHistory() {
    alertHistoryTable.innerHTML = "";

    alertCount.textContent = `${alertHistory.length} EVENTS`;

    emptyAlertHistory.hidden = alertHistory.length !== 0;

    alertHistory.forEach(alert => {
        const row = document.createElement("tr");

        const eventCell = document.createElement("td");
        const eventLabel = document.createElement("span");

        eventLabel.className =
            alert.type === "Warning"
                ? "status warning"
                : "status healthy";

        eventLabel.textContent = alert.type;
        eventCell.appendChild(eventLabel);

        const serverCell = document.createElement("td");
        serverCell.textContent = alert.serverName;

        const detailsCell = document.createElement("td");
        detailsCell.textContent = alert.details;

        const timeCell = document.createElement("td");
        timeCell.textContent = alert.timestamp;

        row.append(
            eventCell,
            serverCell,
            detailsCell,
            timeCell
        );

        alertHistoryTable.appendChild(row);
    });
}

// Clear current and saved history
clearAlertsButton.addEventListener("click", () => {
    alertHistory = [];

    saveAlertHistory();
    renderAlertHistory();
});

// ==========================================
// SHOW NOTIFICATION
// ==========================================

function showAlert(title, message, type = "warning") {
    const notification = document.createElement("div");

    notification.className =
        type === "recovery"
            ? "cloud-alert recovery"
            : "cloud-alert";

    const heading = document.createElement("strong");
    heading.textContent = title;

    const description = document.createElement("p");
    description.textContent = message;

    notification.appendChild(heading);
    notification.appendChild(description);

    alertContainer.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// ==========================================
// SERVER STATUS
// ==========================================

function getServerStatus(server) {
    return server.cpu > 80 || server.memory > 85
        ? "Warning"
        : "Healthy";
}

// ==========================================
// SERVER DETAILS PANEL
// ==========================================

// Update the information inside the details panel
function updateServerDetails(server) {
    detailName.textContent = server.name;
    detailRegion.textContent = server.region;
    detailCpu.textContent = server.cpu + "%";
    detailMemory.textContent = server.memory + "%";
    detailUptime.textContent = server.uptime.toFixed(2) + "%";

    const status = getServerStatus(server);

    detailStatus.textContent = status;
    detailStatus.className =
        status === "Warning"
            ? "status warning"
            : "status healthy";
}

// Display details when a server is selected
function displayServerDetails(server) {
    selectedServer = server;

    updateServerDetails(server);

    serverDetails.hidden = false;

    serverDetails.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

// Close the details panel
closeServerDetails.addEventListener("click", () => {
    serverDetails.hidden = true;
    selectedServer = null;
});

// Remember previous server statuses
const previousStatuses = {};

servers.forEach(server => {
    previousStatuses[server.name] = "Healthy";
});

// Check server status changes
function checkServerAlerts() {
    servers.forEach(server => {
        const currentStatus = getServerStatus(server);
        const previousStatus = previousStatuses[server.name];

        if (
            currentStatus === "Warning" &&
            previousStatus === "Healthy"
        ) {
            const problems = [];

            if (server.cpu > 80) {
                problems.push(`CPU usage: ${server.cpu}%`);
            }

            if (server.memory > 85) {
                problems.push(`Memory usage: ${server.memory}%`);
            }

            const details = problems.join(", ");

            showAlert(
                "⚠ Server Warning",
                `${server.name} (${server.region}) — ${details}`,
                "warning"
            );

            recordAlert("Warning", server.name, details);
        }

        if (
            currentStatus === "Healthy" &&
            previousStatus === "Warning"
        ) {
            const details = "Server returned to Healthy status";

            showAlert(
                "✓ Server Recovered",
                `${server.name} (${server.region}) is back to Healthy status.`,
                "recovery"
            );

            recordAlert("Recovery", server.name, details);
        }

        previousStatuses[server.name] = currentStatus;
    });
}

// ==========================================
// SYSTEM AVAILABILITY
// ==========================================

function updateSystemUptime() {
    const healthyServers = servers.filter(
        server => getServerStatus(server) === "Healthy"
    ).length;

    const availability =
        (healthyServers / servers.length) * 100;

    systemUptime.textContent = availability.toFixed(1) + "%";
}

// ==========================================
// SERVER TABLE
// ==========================================

function calculateAverage(key) {
    const total = servers.reduce(
        (sum, server) => sum + server[key],
        0
    );

    return Math.round(total / servers.length);
}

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

        // Make the row accessible and clickable
        row.style.cursor = "pointer";
        row.title = "Click to view server details";
        row.tabIndex = 0;

        row.addEventListener("click", () => {
            displayServerDetails(server);
        });

        row.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                displayServerDetails(server);
            }
        });

        const nameCell = document.createElement("td");
        nameCell.textContent = server.name;

        const regionCell = document.createElement("td");
        regionCell.textContent = server.region;

        const cpuCell = document.createElement("td");
        cpuCell.textContent = server.cpu + "%";

        const memoryCell = document.createElement("td");
        memoryCell.textContent = server.memory + "%";

        const uptimeCell = document.createElement("td");
        uptimeCell.textContent = server.uptime.toFixed(2) + "%";

        const statusCell = document.createElement("td");
        const statusLabel = document.createElement("span");

        statusLabel.className =
            status === "Warning"
                ? "status warning"
                : "status healthy";

        statusLabel.textContent = status;

        statusCell.appendChild(statusLabel);

        row.append(
            nameCell,
            regionCell,
            cpuCell,
            memoryCell,
            uptimeCell,
            statusCell
        );

        serverTable.appendChild(row);
    });

    noResults.hidden = filteredServers.length !== 0;
}

// ==========================================
// DASHBOARD STATISTICS
// ==========================================

function updateStatistics() {
    cpuValue.textContent = calculateAverage("cpu") + "%";

    memoryValue.textContent = calculateAverage("memory") + "%";

    serverCount.textContent = String(servers.length).padStart(2, "0");

    updateSystemUptime();
}

// ==========================================
// PERFORMANCE CHART
// ==========================================

const labels = ["-15s", "-12s", "-9s", "-6s", "-3s", "Now"];

const cpuHistory = [38, 42, 39, 45, 41, 43];
const memoryHistory = [59, 61, 60, 63, 62, 64];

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
                ticks: {
                    color: "#8998ad"
                },

                grid: {
                    color: "#263449"
                }
            },

            y: {
                min: 0,
                max: 100,

                ticks: {
                    color: "#8998ad"
                },

                grid: {
                    color: "#263449"
                }
            }
        }
    }
});

// ==========================================
// SEARCH AND FILTER
// ==========================================

serverSearch.addEventListener("input", renderServers);

statusFilter.addEventListener("change", renderServers);

// ==========================================
// SIMULATED METRIC UPDATES
// ==========================================

function updateMetrics() {
    servers.forEach(server => {

        server.cpu = Math.max(
            5,
            Math.min(
                95,
                server.cpu + Math.floor(Math.random() * 11) - 5
            )
        );

        server.memory = Math.max(
            10,
            Math.min(
                95,
                server.memory + Math.floor(Math.random() * 7) - 3
            )
        );
    });

    checkServerAlerts();

    updateStatistics();
    renderServers();

    // Keep the selected server details updated
    if (selectedServer) {
        updateServerDetails(selectedServer);
    }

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

// ==========================================
// INITIAL DASHBOARD
// ==========================================

updateStatistics();
renderServers();
renderAlertHistory();

setInterval(updateMetrics, 3000);

console.log("CloudPulse monitoring dashboard initialized.");
