const textArea = document.getElementById("text");
const copyBtn = document.getElementById("copyBtn");
const pasteBtn = document.getElementById("pasteBtn");
const status = document.getElementById("status");

// COPY
copyBtn.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(textArea.value);
        status.textContent = "Status: Copied!";
    } catch (err) {
        status.textContent = "Status: Copy failed!";
    }
});

// PASTE
pasteBtn.addEventListener("click", async () => {
    try {
        const text = await navigator.clipboard.readText();
        textArea.value = text;
        status.textContent = "Status: Pasted!";
    } catch (err) {
        status.textContent = "Status: Paste blocked!";
    }
});
