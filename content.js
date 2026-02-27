// Key used to store dragged page URLs
const STORAGE_KEY = "dragged_pages";

async function getStoredPages() {
    return new Promise(resolve => {
        chrome.storage.local.get([STORAGE_KEY], result => {
            resolve(result[STORAGE_KEY] || []);
        });
    });
}

async function savePage(url) {
    const pages = await getStoredPages();
    if (!pages.includes(url)) {
        pages.push(url);
        chrome.storage.local.set({ [STORAGE_KEY]: pages });
    }
}

async function checkPage() {
    const pages = await getStoredPages();
    const current = location.href;

    if (pages.includes(current)) {
        const banner = document.createElement("div");
        banner.innerText = "✔ Already Downloaded / Dragged";
        banner.style.position = "fixed";
        banner.style.top = "0";
        banner.style.left = "0";
        banner.style.right = "0";
        banner.style.padding = "12px";
        banner.style.background = "red";
        banner.style.color = "white";
        banner.style.fontSize = "20px";
        banner.style.fontWeight = "bold";
        banner.style.textAlign = "center";
        banner.style.zIndex = "999999";
        banner.style.boxShadow = "0 2px 6px rgba(0,0,0,0.3)";
        document.body.appendChild(banner);
    }
}

// Detect drag event on links
document.addEventListener("dragstart", async (event) => {
    const target = event.target;

    // If dragging an <a> link element
    if (target && target.tagName === "A" && target.href) {
        // Save the PAGE URL (address bar), not the dragged link itself
        await savePage(location.href);
    }
});

// Run on page load
checkPage();