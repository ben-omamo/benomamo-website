const contactForm = document.querySelector("#contact-form");

if (contactForm instanceof HTMLFormElement) {
    const nameField = contactForm.querySelector("#name");
    const emailField = contactForm.querySelector("#email");
    const subjectField = contactForm.querySelector("#subject");
    const messageField = contactForm.querySelector("#message");
    const sendCopyField = contactForm.querySelector("#send-copy");
    const messageCount = document.querySelector("#message-count");
    const formStatus = document.querySelector("#form-status");

    if (
        !(nameField instanceof HTMLInputElement) ||
        !(emailField instanceof HTMLInputElement) ||
        !(subjectField instanceof HTMLInputElement) ||
        !(messageField instanceof HTMLTextAreaElement) ||
        !(sendCopyField instanceof HTMLInputElement) ||
        !(messageCount instanceof HTMLElement) ||
        !(formStatus instanceof HTMLElement)
    ) {
        throw new Error("The contact form is missing a required field.");
    }

    const updateMessageCount = () => {
        messageCount.textContent = `${messageField.value.length} / ${messageField.maxLength}`;
    };

    messageField.addEventListener("input", updateMessageCount);
    updateMessageCount();

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        const messageBody = [
            `Name: ${nameField.value.trim()}`,
            `Email: ${emailField.value.trim()}`,
            "",
            messageField.value.trim()
        ].join("\n");
        const mailtoParameters = [
            `subject=${encodeURIComponent(subjectField.value.trim())}`,
            `body=${encodeURIComponent(messageBody)}`
        ];

        if (sendCopyField.checked) {
            mailtoParameters.push(`cc=${encodeURIComponent(emailField.value.trim())}`);
        }

        formStatus.textContent = "Your email app should open with the message ready. Review it there, then press Send.";
        window.location.href = `mailto:benedict8omamo@gmail.com?${mailtoParameters.join("&")}`;
    });
}