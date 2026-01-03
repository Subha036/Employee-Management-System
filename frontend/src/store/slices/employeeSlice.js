import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
const API_URL = 'http://localhost:5001/api/employees';


// Async thunks
export const fetchEmployees = createAsyncThunk(
  "employees/fetchEmployees",
  async () => {
    const response = await axios.get(
      "http://localhost:5001/api/employees/list"
    );
    return response.data.data; // ⭐ FIX
  }
)



export const addEmployee = createAsyncThunk(
  'employees/add',
  async (employeeData) => {
    const response = await axios.post(`${API_URL}/add`, employeeData)
    return response.data.data
  }
)

export const updateEmployee = createAsyncThunk(
  'employees/update',
  async ({ id, data }) => {
    const response = await axios.put(`${API_URL}/${id}`, data)
    return response.data.data
  }
)

export const deleteEmployee = createAsyncThunk(
  'employees/delete',
  async (id) => {
    await axios.delete(`${API_URL}/${id}`)
    return id
  }
)

export const searchEmployees = createAsyncThunk(
  'employees/search',
  async (empId) => {
    const response = await axios.get(`${API_URL}/search?empId=${empId}`)
    return response.data.data
  }
)

export const updateSalary = createAsyncThunk(
  'employees/updateSalary',
  async ({ id, salary }) => {
    const response = await axios.post(`${API_URL}/salary/${id}`, { salary })
    return response.data.data
  }
)

export const applyLeave = createAsyncThunk(
  'employees/applyLeave',
  async ({ id, leaveData }) => {
    const response = await axios.post(`${API_URL}/leave/${id}`, leaveData)
    return response.data.data
  }
)

const employeeSlice = createSlice({
  name: 'employees',
  initialState: {
    items: [],
    loading: false,
    error: null,
    searchResults: []
  },
  reducers: {
    clearSearch: (state) => {
      state.searchResults = []
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      // Add
      .addCase(addEmployee.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(addEmployee.fulfilled, (state, action) => {
        state.loading = false
        state.items.unshift(action.payload)
      })
      .addCase(addEmployee.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      // Update
      .addCase(updateEmployee.fulfilled, (state, action) => {
        const index = state.items.findIndex(emp => emp._id === action.payload._id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
      })
      // Delete
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.items = state.items.filter(emp => emp._id !== action.payload)
      })
      // Search
      .addCase(searchEmployees.fulfilled, (state, action) => {
        state.searchResults = action.payload
      })
  }
})

export const { clearSearch } = employeeSlice.actions
export default employeeSlice.reducer

