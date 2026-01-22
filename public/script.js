const API_URL = "http://localhost:4444/fours";

const fourInput = document.getElementById("fourInput");
const message = document.getElementById("message");
const fourList = document.getElementById("fourList");

const saveBtn = document.getElementById("saveBtn");
const loadBtn = document.getElementById("loadBtn");

saveBtn.addEventListener("click", saveFour);
loadBtn.addEventListener("click", loadFours);

function showMessage(text, isError = false) {
    message.textContent = text;
    message.className = isError ? "error" : "success";
}

function saveFour() {
    const four = fourInput.value;

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ four })
    })
        .then(res => res.json().then(data => ({ ok: res.ok, data })))
        .then(({ ok, data }) => {
            if (!ok) {
                showMessage(data.message, true);
                return;
            }
            showMessage("Sikeres mentés");
            fourInput.value = "";
            loadFours();
        })
        .catch(() => showMessage("Szerverhiba", true));
}

function loadFours() {
    fetch(API_URL)
        .then(res => res.json())
        .then(fours => {
            fourList.innerHTML = "";
            fours.forEach(f => {
                const li = document.createElement("li");
                li.textContent = `ID: ${f.id} – ${f.four}`;
                fourList.appendChild(li);
            });
        });
}

loadFours();
