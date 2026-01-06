function calculateInternalMarks() {

    // Clear previous error
    document.getElementById("errorMsg").innerText = "";

    // Read inputs
    let cia1 = Number(document.getElementById("cia1").value);
    let cia2 = Number(document.getElementById("cia2").value);
    let assign1 = Number(document.getElementById("assign1").value);
    let assign2 = Number(document.getElementById("assign2").value);
    let assumed = Number(document.getElementById("assumed").value);

    // Validation: empty input check
    if (
        isNaN(cia1) || isNaN(cia2) ||
        isNaN(assign1) || isNaN(assign2) ||
        isNaN(assumed)
    ) {
        document.getElementById("errorMsg").innerText =
            "All fields are required.";
        return;
    }

    // Validation: range check for CIA & Assignments
    if (
        cia1 < 0 || cia1 > 100 ||
        cia2 < 0 || cia2 > 100 ||
        assign1 < 0 || assign1 > 100 ||
        assign2 < 0 || assign2 > 100
    ) {
        document.getElementById("errorMsg").innerText =
            "CIA and Assignment marks must be between 0 and 100.";
        return;
    }

    // Validation: range check for Assumed Mark
    if (assumed < 0 || assumed > 100) {
        document.getElementById("errorMsg").innerText =
            "Assumed mark must be between 0 and 100.";
        return;
    }

    // STEP 1: Convert CIA marks to 60
    let cia1Converted = (cia1 / 100) * 60;
    let cia2Converted = (cia2 / 100) * 60;

    // STEP 2: Convert Assignment marks to 40
    let assign1Converted = (assign1 / 100) * 40;
    let assign2Converted = (assign2 / 100) * 40;

    // STEP 3: Calculate Internal Total (out of 200)
    let internalTotal =
        (cia1Converted + assign1Converted) +
        (cia2Converted + assign2Converted);

    // STEP 4: Convert Internal Total to 40
    let totalInternalMarks = (internalTotal / 200) * 40;

    // STEP 5: Convert Assumed Mark to 60
    let assumedConverted = (assumed / 100) * 60;

    // STEP 6: Final Score
    let finalScore = totalInternalMarks + assumedConverted;

    // Display results (rounded to 2 decimals)
    document.getElementById("internal200").innerText =
        `Internal Total: ${internalTotal.toFixed(2)} / 200`;

    document.getElementById("internal40").innerText =
        `Total Internal Marks: ${totalInternalMarks.toFixed(2)} / 40`;

    document.getElementById("assumed60").innerText =
        `Converted Assumed Mark: ${assumedConverted.toFixed(2)} / 60`;

    document.getElementById("finalScore").innerText =
        `Final Score: ${finalScore.toFixed(2)}`;
}
