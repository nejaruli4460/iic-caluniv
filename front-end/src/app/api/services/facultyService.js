import axios from "axios";

export const getFaculty = async () => {
  const response = await axios.get("/JSON/iic-structure.json"); // or /api/faculty
  return response.data; // 🔥 THIS LINE IS REQUIRED
};