import { configureStore } from '@reduxjs/toolkit'
import employeeReducer from './slices/employeeSlice'
import departmentReducer from './slices/departmentSlice'
import leaveReducer from './slices/leaveSlice'

export const store = configureStore({
  reducer: {
    employees: employeeReducer,
    departments: departmentReducer,
    leaves: leaveReducer,
  },
})

