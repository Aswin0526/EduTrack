export const isTokenValid = async (token) => {
  if (!token) return false;

  try {
    const response = await fetch(`${process.env.REACT_APP_API_URL}/tdata`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    // If the response is ok (status 200-299), return true

    if (response.ok) {
      return true;
    } else {
      // Handle the case when the token is invalid (e.g., status 401 or 403)
      return false;
    }
  } catch (error) {
    // Handle network or server errors
    console.error("Error verifying token:", error);
    return false;
  }
};
