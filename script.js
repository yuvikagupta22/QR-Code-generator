const qrText = document.getElementById("qr-text");
const sizes = document.getElementById("sizes");
const generateBtn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");
const qrContainer = document.querySelector(".qr-body");

let size = sizes.value;

// Update size when dropdown changes
sizes.addEventListener("change", () => {
    size = sizes.value;
});

// Generate QR Code
generateBtn.addEventListener("click", () => {
    generateQRCode();
});

// Download QR Code
downloadBtn.addEventListener("click", () => {
    downloadQRCode();
});

function generateQRCode() {
    const text = qrText.value.trim();

    if (text === "") {
        alert("Please enter text or URL!");
        qrText.focus();
        return;
    }

    // Clear previous QR Code
    qrContainer.innerHTML = "";

    // Disable button while generating
    downloadBtn.disabled = true;

    new QRCode(qrContainer, {
        text: text,
        width: Number(size),
        height: Number(size),
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H,
    });

    // Enable download after QR is created
    setTimeout(() => {
        downloadBtn.disabled = false;
    }, 200);
}

function downloadQRCode() {
    const img = qrContainer.querySelector("img");
    const canvas = qrContainer.querySelector("canvas");

    if (img) {
        const link = document.createElement("a");
        link.href = img.src;
        link.download = "QRCode.png";
        link.click();
    } else if (canvas) {
        const link = document.createElement("a");
        link.href = canvas.toDataURL("image/png");
        link.download = "QRCode.png";
        link.click();
    }
}

// Press Enter to generate QR Code
qrText.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        generateQRCode();
    }
});