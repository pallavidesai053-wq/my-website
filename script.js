function downloadPDF() {
    const element = document.getElementById("resumeContent");

    const options = {
        margin: 0.5,
        filename: "Pallavi_Resume.pdf",
        image: { type: "jpeg", quality: 1 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "letter", orientation: "portrait" }
    };

    html2pdf().from(element).set(options).save();
}