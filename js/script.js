// 1. Die Elemente von der Seite "greifen"
const filterEingabe = document.getElementById("filterEingabe");
const landFilter = document.getElementById("landFilter");
const tabellenKoerper = document.getElementById("tabellenKoerper");

// 2. Die Filter-Funktion
function tabelleFiltern() {
    const suchtext = filterEingabe.value.toLowerCase();
    const gewaehltesLand = landFilter.value;

    // Alle Zeilen im Tabellenkörper durchgehen
    const zeilen = tabellenKoerper.getElementsByTagName("tr");

    for (let zeile of zeilen) {
        const land = zeile.cells[0].textContent;
        const unternehmen = zeile.cells[1].textContent;

        // Passt die Zeile zum Suchtext? (Land ODER Unternehmen)
        const passtZumText =
            land.toLowerCase().includes(suchtext) ||
            unternehmen.toLowerCase().includes(suchtext);

        // Passt die Zeile zum gewählten Land? 
        const passtZumLand =
            gewaehltesLand === "" || land === gewaehltesLand;

        // Wenn beides übereinstimmt, anzeigen, sonst ausblenden
        if (passtZumText && passtZumLand) {
            zeile.style.display = "";
        } else {
            zeile.style.display = "none";
        }
    }
}

// 3. Auf Eingaben reagieren
filterEingabe.addEventListener("input", tabelleFiltern);
landFilter.addEventListener("change", tabelleFiltern);

// Sortieren
const kopfzellen = document.querySelectorAll("#daten thead th");
let sortRichtung = 1;

kopfzellen.forEach(function (th, spaltenIndex) {
    th.style.cursor = "pointer"; // Mauszeiger wird zur Hand
    th.addEventListener("click", function () {
        tabelleSortieren(spaltenIndex);
        sortRichtung = sortRichtung * -1;
    });
});

function tabelleSortieren(spalte) {
    // Zeilen in eine echte Liste umwandeln, damit man sortieren kann
    const zeilen = Array.from(tabellenKoerper.getElementsByTagName("tr"));

    zeilen.sort(function (a, b) {
        const wertA = a.cells[spalte].textContent;
        const wertB = b.cells[spalte].textContent;

        // Zahlen vergleichen, wenn beide Werte Zahlen sind
        if (!isNaN(wertA) && !isNaN(wertB)) {
            return (wertA - wertB) * sortRichtung;
        }
        // Sonst als Text vergleichen (localeCompare kann auch Umlaute)
        return wertA.localeCompare(wertB) * sortRichtung;
    });

    // Die sortierten Zeilen wieder in die Tabelle einfügen
    zeilen.forEach(function (zeile) {
        tabellenKoerper.appendChild(zeile);
    });
}

// RTL-Umschalter: Menü links/rechts je nach Schriftkultur
const richtungBtn = document.getElementById("richtungBtn");

richtungBtn.addEventListener("click", function () {
    const html = document.documentElement;

    if (html.getAttribute("dir") === "rtl") {
        html.setAttribute("dir", "ltr");
        richtungBtn.textContent = "عربي (RTL)";
    } else {
        html.setAttribute("dir", "rtl");
        richtungBtn.textContent = "Deutsch (LTR)";
    }
});