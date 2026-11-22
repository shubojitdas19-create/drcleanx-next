"use client";

const WA_NUMBER = "917865913249";
const WA_MESSAGE = encodeURIComponent("Hi! I'd like to know more about Dr Cleanx products.");
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

export function WhatsappFab() {
  return (
    <a
      aria-label="Chat with Dr Cleanx on WhatsApp"
      className="whatsapp-fab"
      href={WA_LINK}
      rel="noopener noreferrer"
      target="_blank"
      title="Chat with us on WhatsApp"
    >
      {/* WhatsApp official icon */}
      <svg aria-hidden="true" fill="currentColor" height="28" viewBox="0 0 32 32" width="28" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 .5C7.44.5.5 7.44.5 16c0 2.74.72 5.42 2.08 7.78L.5 31.5l8-2.04A15.44 15.44 0 0016 31.5c8.56 0 15.5-6.94 15.5-15.5S24.56.5 16 .5zm0 28.3a12.75 12.75 0 01-6.5-1.78l-.46-.27-4.76 1.22 1.26-4.63-.3-.48A12.8 12.8 0 013.2 16c0-7.07 5.75-12.8 12.8-12.8S28.8 8.93 28.8 16 23.07 28.8 16 28.8zm7.02-9.56c-.38-.19-2.27-1.12-2.63-1.25-.35-.13-.61-.19-.87.19-.26.38-1 1.25-1.23 1.5-.22.26-.45.3-.83.1-.38-.2-1.62-.6-3.09-1.9-1.14-1.02-1.91-2.28-2.13-2.66-.23-.38-.02-.58.17-.77.17-.17.38-.45.57-.67.19-.23.26-.38.38-.64.13-.26.07-.49-.03-.67-.1-.19-.87-2.1-1.19-2.87-.31-.75-.64-.65-.87-.66l-.74-.01c-.26 0-.67.1-1.02.49-.35.38-1.33 1.3-1.33 3.17s1.36 3.68 1.55 3.93c.19.26 2.68 4.1 6.49 5.74.91.39 1.62.63 2.17.8.91.29 1.74.25 2.4.15.73-.11 2.27-.93 2.59-1.83.32-.9.32-1.67.22-1.83-.09-.16-.35-.26-.73-.45z" />
      </svg>
      <span className="whatsapp-fab-tooltip">Chat with us</span>
    </a>
  );
}
