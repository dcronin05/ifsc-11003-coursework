const form = document.querySelector("#record-form form");
const message = document.querySelector("#form-message");

form?.addEventListener("submit", async (event) => {
    event.preventDefault(); // don't leave the page
    message.textContent = "Sending...";

    try {
        const response = await fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: { Accept: "application/json" },
        });

        if (!response.ok) throw new Error("Form not accepted");

        form.reset();
        message.textContent = "Thank you! Your idea was sent.";
    } catch {
        message.textContent = "Sorry, that didn't send. Please try again.";
    }
});

const dialog = document.createElement("dialog");
const bigImage = document.createElement("img");
bigImage.alt = "";

dialog.append(bigImage);
document.body.append(dialog);

document.querySelectorAll("figure a").forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault(); // don't leave the page
        bigImage.src = link.href;
        bigImage.alt = link.querySelector("img").alt;
        dialog.showModal();
    });
});

// clicking anywhere, including the button, closes it
dialog.addEventListener("click", () => dialog.close());