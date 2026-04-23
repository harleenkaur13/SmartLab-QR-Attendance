const BASE_URL = "http://localhost:5000/api";

export const registerUser = async (data) => {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  return res.json();
};

export const validateDevice = async (deviceId) => {
  const res = await fetch(`${BASE_URL}/auth/validate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ deviceId })
  });

  return res.json();
};

export const scanQR = async (data) => {
  const res = await fetch(`${BASE_URL}/attendance/scan`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  return res.json();
};

export const getOccupancy = async (labId) => {
  const res = await fetch(`${BASE_URL}/occupancy/${labId}`);
  return res.json();
};