// URL-ul API-ului pentru Fapte Diverse (API 5 din lista temei)
const API_URL = "https://uselessfacts.jsph.pl/random.json?language=en";

// Funcție asincronă pentru preluarea datelor
async function getUselessFact() {
    // Selectarea elementelor din DOM
    const factText = document.getElementById('fact-text');
    const tableBody = document.getElementById('meta-table-body');
    const badge = document.getElementById('statusBadge');
    
    // 1. Logging început proces (Cerință Debugging)
    console.log("--> [1] Cerere inițiată către API...");
    
    // UI Update - arătăm utilizatorului că se încarcă
    factText.textContent = "Se încarcă...";
    badge.textContent = "🔄 Se procesează...";
    badge.style.backgroundColor = "#fff3cd"; // Galben pentru loading
    badge.style.color = "#856404";

    try {
        // 2. Fetch cu Await (Cerință Async/Await)
        const response = await fetch(API_URL);

        // Verificăm dacă răspunsul serverului este OK
        if (!response.ok) {
            throw new Error(`Eroare HTTP! Status: ${response.status}`);
        }

        // Conversia răspunsului în JSON
        const data = await response.json();

        // 3. Logging succes date (Cerință Debugging)
        console.log("--> [2] Date primite cu succes:", data);

        // Actualizare DOM - Textul Principal
        factText.textContent = `"${data.text}"`;

        // Actualizare DOM - Tabelul (Cerință Structură Tabelară)
        // Verificăm dacă există sursa, altfel punem 'Necunoscut'
        const sourceText = data.source ? data.source : "Necunoscut";
        
        tableBody.innerHTML = `
            <tr>
                <td>${data.id.substring(0, 8)}...</td>
                <td>${data.language.toUpperCase()}</td>
                <td><a href="${data.source_url}" target="_blank">Link Sursă</a></td>
            </tr>
        `;

        // Actualizare Badge - Succes
        badge.textContent = "🟢 API Online - Date Actualizate";
        badge.style.backgroundColor = "#e6fffa";
        badge.style.color = "#047857";
        
        console.log("--> [3] Interfața a fost actualizată.");

    } catch (error) {
        // 4. Gestionarea Erorilor (Cerință Try/Catch)
        console.error("--> [EROARE] A apărut o problemă:", error);
        
        // Afișăm eroarea în interfață
        factText.textContent = "Ne pare rău, nu am putut încărca un fapt. Verifică consola.";
        badge.textContent = "🔴 Eroare Conexiune";
        badge.style.backgroundColor = "#fed7d7";
        badge.style.color = "#c53030";
        
        // Alertă pentru utilizator (Opțional dar recomandat în temă)
        alert("Eroare la conectarea cu API-ul Useless Facts!");
    }
}

// Apelăm funcția o dată la încărcarea paginii pentru a nu avea pagina goală
document.addEventListener('DOMContentLoaded', () => {
    console.log("Aplicația a pornit.");
    getUselessFact();
});