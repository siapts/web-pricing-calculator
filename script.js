function calculatePrice() {

    // Get the user's inputs
    const designHours = Number(document.getElementById("designHours").value);
    const developmentHours = Number(document.getElementById("developmentHours").value);
    const hourlyRate = Number(document.getElementById("hourlyRate").value);
    const revisionRounds = Number(document.getElementById("revisionRounds").value);
    const revisionHours = Number(document.getElementById("revisionHours").value);
    const expenses = Number(document.getElementById("expenses").value);
    const overhead = Number(document.getElementById("overhead").value);

    // Calculate total hours
    const revisionTotal = revisionRounds * revisionHours;

    const totalHours =
        designHours +
        developmentHours +
        revisionTotal;

    // Calculate base project price
    const laborCost = totalHours * hourlyRate;

    const overheadCost = laborCost * (overhead / 100);

    const basePrice =
        laborCost +
        overheadCost +
        expenses;

    // Create three pricing levels
    const minimumPrice = basePrice * 0.80;
    const recommendedPrice = basePrice;
    const premiumPrice = basePrice * 1.25;

    // Display the results
    document.getElementById("minimumPrice").textContent =
        formatMoney(minimumPrice);

    document.getElementById("recommendedPrice").textContent =
        formatMoney(recommendedPrice);

    document.getElementById("recommendedPrice2").textContent =
        formatMoney(recommendedPrice);

    document.getElementById("premiumPrice").textContent =
        formatMoney(premiumPrice);

    document.getElementById("totalHours").textContent =
        totalHours;

    // Show results
    document.getElementById("results").classList.remove("hidden");
}


// Format numbers as dollars
function formatMoney(amount) {
    return "$" + Math.round(amount).toLocaleString();
}