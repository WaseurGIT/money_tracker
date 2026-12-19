export const getCurrentUser = async () => {
  const response = await fetch('http://localhost:8000/auth/me', {
    method: "GET",
    credentials: "include",
  });

  if (response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Unable to get current user");
  }

  return await response.json();
};


export const registerUser = async (userData) => {
  const response = await fetch('http://localhost:8000/auth/register', {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Registration failed");
  }

  return data;
};

export const loginUser = async (userData) => {
  const response = await fetch('http://localhost:8000/auth/login', {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Invalid email or password");
  }

  return data;
};

export const logoutUser = async () => {
  const response = await fetch("http://localhost:8000/auth/logout", {
    method: "POST",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Logout failed");
  }

  return data;
};