const searchBtn = document.getElementById("searchBtn");
const stationSelect = document.getElementById("station");
const results = document.getElementById("results");
const status = document.getElementById("status");

searchBtn.addEventListener("click", getTrains);

async function getTrains() {
    
    const station = stationSelect.value;

    const url =
        `https://rata.digitraffic.fi/api/v1/live-trains/station/${station}` +
        `?arrived_trains=5&arriving_trains=10` +
        `&departed_trains=5&departing_trains=10`;

    status.textContent = "Loading train information...";
    results.innerHTML = "";

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const trains = await response.json();

        displayTrains(trains);

        status.textContent = "";

    } catch (error) {

        status.textContent =
            "Could not load train information.";

        console.error(error);
    }
}

function displayTrains(trains) {
    results.innerHTML = "";

    if (trains.length === 0) {
        results.innerHTML = `
            <tr>
                <td colspan="6" class="p-6 text-center text-slate-400">
                    No trains found.
                </td>
            </tr>
        `;
        return;
    }

    trains.forEach(train => {

        const station = stationSelect.value;

        const stop = train.timeTableRows.find(row =>
            row.stationShortCode === station
        );

        if (!stop) return;

        const scheduled = new Date(stop.scheduledTime);
        const scheduledTime = scheduled.toLocaleTimeString("fi-FI", {
            hour: "2-digit",
            minute: "2-digit"
        });

        const actualTime = stop.actualTime
            ? new Date(stop.actualTime).toLocaleTimeString("fi-FI", {
                hour: "2-digit",
                minute: "2-digit"
            })
            : "—";

        const delay = stop.differenceInMinutes;

        const row = document.createElement("tr");

        row.className =
            "border-b border-slate-800 hover:bg-slate-800 transition";

        row.innerHTML = `
            <td class="p-4 font-bold text-sky-400">
                ${train.trainNumber} ${train.trainType}
            </td>

            <td class="p-4">
                ${stop.stationShortCode}
            </td>

            <td class="p-4">
                ${scheduledTime}
            </td>

            <td class="p-4">
                ${actualTime}
            </td>

            <td class="p-4">
                ${stop.commercialTrack || "—"}
            </td>

            <td class="p-4">
                ${delay != null ? delay + " min" : "—"}
            </td>
        `;

        results.appendChild(row);
    });
}

