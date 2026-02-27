const STORAGE_KEY = "dragged_pages";

document.addEventListener("DOMContentLoaded", () => {
    const countSpan = document.getElementById("count");
    const exportBtn = document.getElementById("exportBtn");
    const importFileInput = document.getElementById("importFile");
    const clearBtn = document.getElementById("clearBtn");
    const pageList = document.getElementById("pageList");
    const emptyMessage = document.getElementById("emptyMessage");

    function renderList(pages) {
        pageList.innerHTML = "";
        if (!pages || pages.length === 0) {
            emptyMessage.style.display = "block";
            return;
        }
        emptyMessage.style.display = "none";
        pages.forEach((url, index) => {
            const li = document.createElement("li");
            li.textContent = (index + 1) + ". " + url;
            pageList.appendChild(li);
        });
    }

    // Load current list + count
    chrome.storage.local.get([STORAGE_KEY], result => {
        const pages = result[STORAGE_KEY] || [];
        countSpan.textContent = pages.length;
        renderList(pages);
    });

    // Export as JSON file
    exportBtn.addEventListener("click", () => {
        chrome.storage.local.get([STORAGE_KEY], result => {
            const pages = result[STORAGE_KEY] || [];
            const data = { [STORAGE_KEY]: pages };
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            const ts = new Date().toISOString().replace(/[:.]/g, "-");
            a.href = url;
            a.download = "dragged_pages_" + ts + ".json";
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
        });
    });

    // Import from JSON file
    importFileInput.addEventListener("change", () => {
        const file = importFileInput.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = e => {
            try {
                const text = e.target.result;
                const data = JSON.parse(text);

                let pages = [];
                if (Array.isArray(data)) {
                    pages = data;
                } else if (data && Array.isArray(data[STORAGE_KEY])) {
                    pages = data[STORAGE_KEY];
                }

                // Clean + dedupe
                pages = pages
                    .filter(u => typeof u === "string" && u.startsWith("http"))
                    .filter((u, i, arr) => arr.indexOf(u) === i);

                chrome.storage.local.set({ [STORAGE_KEY]: pages }, () => {
                    countSpan.textContent = pages.length;
                    renderList(pages);
                    alert("Import successful! Stored " + pages.length + " pages.");
                });
            } catch (err) {
                console.error(err);
                alert("Import failed: invalid JSON file.");
            }
        };
        reader.readAsText(file);
    });

    // Clear all saved pages
    clearBtn.addEventListener("click", () => {
        if (!confirm("Clear all saved pages? This cannot be undone.")) return;
        chrome.storage.local.set({ [STORAGE_KEY]: [] }, () => {
            countSpan.textContent = "0";
            renderList([]);
        });
    });
});