import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
const API_URL = "http://127.0.0.1:8000/api/stagiaires";
// 1. Read (GET)
export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  const response = await axios.get(API_URL);
  return response.data;
});
// 2. Create (POST)
export const addUser = createAsyncThunk("users/addUser", async (user) => {
  const response = await axios.post(API_URL, user);
  return response.data;
});
// 3. Delete (DELETE)
export const deleteUser = createAsyncThunk("users/deleteUser", async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});
// 4. Update (PUT)
export const userUpdate = createAsyncThunk(
  "users/userUpdate",
  async (newUser) => {
    const response = await axios.put(`${API_URL}/${newUser.id}`, newUser);
    return response.data;
  }
);
const StudentsSlice = createSlice({
  name: "Students",
  initialState: {
    data: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ===== fetchUsers =====
      .addCase(fetchUsers.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      }) // ===== DeleteUser =====
      .addCase(deleteUser.pending, (state) => {
        state.status = "loading";
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = state.data.filter((user) => user.id !== action.payload);
        console.log(state.data);
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});
export default StudentsSlice.reducer;
