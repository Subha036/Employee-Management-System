import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const API_URL = 'http://localhost:5001/api/leaves';

// Async thunks
export const fetchLeaves = createAsyncThunk(
  "leaves/fetchLeaves",
  async () => {
    const response = await axios.get(`${API_URL}/list`);
    return response.data.data;
  }
)

export const updateLeave = createAsyncThunk(
  'leaves/update',
  async ({ id, data }) => {
    const response = await axios.put(`${API_URL}/${id}`, data)
    return response.data.data
  }
)

export const deleteLeave = createAsyncThunk(
  'leaves/delete',
  async (id) => {
    await axios.delete(`${API_URL}/${id}`)
    return id
  }
)

const leaveSlice = createSlice({
  name: 'leaves',
  initialState: {
    items: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchLeaves.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchLeaves.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchLeaves.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      // Update
      .addCase(updateLeave.fulfilled, (state, action) => {
        const index = state.items.findIndex(leave => leave._id === action.payload._id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
      })
      // Delete
      .addCase(deleteLeave.fulfilled, (state, action) => {
        state.items = state.items.filter(leave => leave._id !== action.payload)
      })
  }
})

export default leaveSlice.reducer