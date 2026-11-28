
const API_URL = "http://aguafix-512.ddnsking.com";

async function request(endpoint, options = {}) {
  let response;

  try {
    response = await fetch(`${API_URL}${endpoint}`, options);
  } catch {
    throw new Error(
      "No fue posible conectar con AguaFix. Revisa tu conexión e inténtalo nuevamente."
    );
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      data.message ||
      data.error ||
      data.errors?.[0]?.message ||
      `Error del servidor (${response.status}).`;

    throw new Error(message);
  }

  return data;
}

export async function loginUser(credentials) {
  return request("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });
}

export async function registerUser(userData) {
  return request("/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });
}

export async function getReports(token) {
  return request("/api/reports", {
    method: "GET",
    headers: token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : {},
  });
}

export async function createReport(reportData, token) {
  return request("/api/reports", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: reportData,
  });
}
