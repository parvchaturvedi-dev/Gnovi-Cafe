export const RESERVATIONS_KEY = "gnoviReservations";
export const ADMIN_SESSION_KEY = "gnoviAdminSession";

export function getReservations() {
  try {
    return JSON.parse(localStorage.getItem(RESERVATIONS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveReservation(reservation) {
  const reservations = getReservations();
  const nextReservations = [
    {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      status: "Pending",
      ...reservation,
    },
    ...reservations,
  ];

  localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(nextReservations));
  return nextReservations;
}

export function isAdminLoggedIn() {
  return localStorage.getItem(ADMIN_SESSION_KEY) === "true";
}

export function setAdminLoggedIn(value) {
  if (value) {
    localStorage.setItem(ADMIN_SESSION_KEY, "true");
  } else {
    localStorage.removeItem(ADMIN_SESSION_KEY);
  }
}
