export const handleWhatsAppClick = () => {
  const phoneNumber = "553591429222";
  const message = encodeURIComponent("Olá! gostaria de saber mais sobre seus produtos!");
  const url = `https://wa.me/${phoneNumber}?text=${message}`;

  if (typeof window !== "undefined") {
    window.open(url, "_blank", "noopener,noreferrer");
  }
};