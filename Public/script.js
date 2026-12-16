
const slots = Array.from({ length: 10 }, (_, i) => ({
    id: `P${String(i + 1).padStart(2, "0")}`,
    status: "vacant"
}));

function displaySlots() {
    const parking = document.getElementById("parkingSlots");
    const selector = document.getElementById("slotSelect");

    parking.innerHTML = "";
    selector.innerHTML = "";

    slots.forEach(slot => {
        const card = document.createElement("div");

        card.className = `slot ${slot.status}`;
        card.textContent =
            `${slot.id} - ${slot.status.toUpperCase()}`;

        parking.appendChild(card);

        const option = document.createElement("option");
        option.value = slot.id;
        option.textContent = slot.id;

        selector.appendChild(option);
    });

    const occupied = slots.filter(
        slot => slot.status === "occupied"
    ).length;

    document.getElementById("total").textContent = slots.length;
    document.getElementById("occupied").textContent = occupied;
    document.getElementById("available").textContent =
        slots.length - occupied;
}

function updateSlot(status) {
    const selectedId =
        document.getElementById("slotSelect").value;

    const slot = slots.find(item => item.id === selectedId);

    if (!slot) return;

    if (slot.status === status) {
        alert("This parking slot already has this status.");
        return;
    }

    slot.status = status;

    const activity = document.createElement("li");
    activity.textContent =
        `${slot.id} changed to ${status} at ${new Date().toLocaleTimeString()}`;

    document.getElementById("history").prepend(activity);

    displaySlots();
}

displaySlots();
