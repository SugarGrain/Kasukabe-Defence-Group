const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

async function request(url, options = {}) {
  const res = await fetch(url, { ...options, headers: authHeaders() });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

export const createClaim = (body) =>
  request("/api/claims", { method: "POST", body: JSON.stringify(body) });

export const getMyClaims = () => request("/api/claims/mine");

export const getAllClaims = () => request("/api/claims");

export const updateClaimStatus = (id, status, adminMessage) =>
  request(`/api/claims/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status, adminMessage }),
  });

export const recoverClaim = (id, handoverNote) =>
  request(`/api/claims/${id}/recover`, {
    method: "PATCH",
    body: JSON.stringify({ handoverNote }),
  });