const searchBtn = document.getElementById("searchBtn");
const stationSelect = document.getElementById("station");
const results = document.getElementById("results");
const status = document.getElementById("status");

searchBtn.addEventListener("click", getTrains);

async function getTrains() {
    
    const station = stationSelect.value;

    // API osoite
    const url =
        `https://rata.digitraffic.fi/api/v1/live-trains/station/${station}` +
        `?arrived_trains=5&arriving_trains=10` +
        `&departed_trains=5&departing_trains=10`;

    status.textContent = "Loading train information...";
    results.innerHTML = "";

    try {
        // tekee pyynnön digitrafficille.
        const response = await fetch(url);

        // Tarkistaa menikö pyyntö läpi, jos ei luodaan "API request failed" virhe viesti
        if (!response.ok) {
            throw new Error("API request failed");
        }

        // Muuttaa tiedon käytettäväksi dataksi
        const trains = await response.json();

        displayTrains(trains);

        status.textContent = "";

    } catch (error) {
        // Näyttää virhe viestin, console.error printaa tarkemmat tiedot konsoliin
        status.textContent = "Could not load train information.";
        console.error(error);
    }
}


// Näyttää tiedot sivulla
function displayTrains(trains) {
    results.innerHTML = "";

    // Jos ei löydä yhtään junaa niin laittaa "No Trains found" viestin 
    if (trains.length === 0) {
        results.innerHTML = `
            <tr>
                <td colspan="6" class="p-6 text-center text-slate-400">
                    No trains found.
                </td>
            </tr>
        `;
        // Lopettaa funktion suorittamisen
        return;
    }

    // Käy jokaisen APIsta saadun junan läpi.
    trains.forEach(train => {

        // Hakee käyttäjän valitseman aseman
        const station = stationSelect.value;

        const stop = train.timeTableRows.find(row =>
            row.stationShortCode === station
        );

        if (!stop) return;

        // Muuttaa ajan Dato olioksi
        const scheduled = new Date(stop.scheduledTime);

        // Muuttaa ajan suomen aikaan
        const scheduledTime = scheduled.toLocaleTimeString("fi-FI", {
            hour: "2-digit",
            minute: "2-digit"
        });

        // Muuttaa ajan suomen aikaan, jos ei löydä mitään "actualTime" niin laittaa sen tilalle "—"
        const actualTime = stop.actualTime
            ? new Date(stop.actualTime).toLocaleTimeString("fi-FI", {
                hour: "2-digit",
                minute: "2-digit"
            })
            : "—";

        const delay = stop.differenceInMinutes;

        // Luo taulukon rivin
        const row = document.createElement("tr");
 
        // Asetaa Tailwind tyylit
        row.className =
            "border-b border-slate-800 hover:bg-slate-800 transition";

        // Taulukon sisäinen tieto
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
        // Jos myöhästymisestä löytyy tietoa niin se näytetään minuutteina jos ei niin "—"

        // Lisää taulukon sivulle
        results.appendChild(row);
    });
}

