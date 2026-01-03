import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const API_URL = 'http://localhost:5001/api/departments';

// Async thunks
export const fetchDepartments = createAsyncThunk(
  "departments/fetchDepartments",
  async () => {
    const response = await axios.get(`${API_URL}/list`);
    return response.data.data;
  }
)

export const addDepartment = createAsyncThunk(
  'departments/add',
  async (departmentData) => {
    const response = await axios.post(`${API_URL}/add`, departmentData)
    return response.data.data
  }
)

export const updateDepartment = createAsyncThunk(
  'departments/update',
  async ({ id, data }) => {
    const response = await axios.put(`${API_URL}/${id}`, data)
    return response.data.data
  }
)

export const deleteDepartment = createAsyncThunk(
  'departments/delete',
  async (id) => {
    await axios.delete(`${API_URL}/${id}`)
    return id
  }
)

const departmentSlice = createSlice({
  name: 'departments',
  initialState: {
    items: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchDepartments.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchDepartments.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchDepartments.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      // Add
      .addCase(addDepartment.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(addDepartment.fulfilled, (state, action) => {
        state.loading = false
        state.items.unshift(action.payload)
      })
      .addCase(addDepartment.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      // Update
      .addCase(updateDepartment.fulfilled, (state, action) => {
        const index = state.items.findIndex(dep => dep._id === action.payload._id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
      })
      // Delete
      .addCase(deleteDepartment.fulfilled, (state, action) => {
        state.items = state.items.filter(dep => dep._id !== action.payload)
      })
  }
})

export default departmentSlice.reducer