
export function useWhatsApp() {
    const phone = '237696172899'; // Ton numéro sans le '+'

    const sendToWhatsApp = (formData) => {
        const message = `*Nouveau Projet - Ninja Codeur*%0A%0A` +
            `*Nom:* ${formData.name}%0A` +
            `*Email:* ${formData.email}%0A` +
            `*Sujet:* ${formData.subject}%0A%0A` +
            `*Message:*%0A${formData.message}`;

        const whatsappUrl = `https://wa.me/${phone}?text=${message}`;

        // Ouvre WhatsApp dans un nouvel onglet
        window.open(whatsappUrl, '_blank');
    };

    return {
        sendToWhatsApp
    };
}