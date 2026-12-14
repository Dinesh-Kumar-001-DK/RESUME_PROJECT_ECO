// Formats a number as Indian rupees.
export function formatPrice(value) {
  const amount = Number(value);
  return "₹" + amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

// Picks the readable message from an API error, or uses a fallback.
export function getErrorMessage(error, fallbackMessage) {
  if (
    error &&
    error.response &&
    error.response.data &&
    error.response.data.message
  ) {
    return error.response.data.message;
  }
  return fallbackMessage;
}

// Shows a date and time in a short Indian format.
export function formatDate(value) {
  if (!value) {
    return "";
  }
  return new Date(value).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}
