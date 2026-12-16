import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'
import {toRejectValue} from '../helpers/utility'

// api
import * as DashboardAPI from '../services/dashboard.service'

export const getDashboard = createAsyncThunk('dashboard/GET_DASHBOARD', async (param, {rejectWithValue}) => {
  try {
    const response = await DashboardAPI.getDashboard()
    return response.data
  } catch (e) {
    return rejectWithValue(toRejectValue(e))
  }
})

const initialState = {
  data: null, // 화면 한 장의 값. 다시 조회에 실패해도 마지막으로 받은 값을 그대로 둔다
  isError: false, // 가장 최근 조회가 실패했는지
}

const dashboard = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getDashboard.fulfilled, (state, {payload}) => {
      state.data = payload.data
      state.isError = false
    })
    builder.addCase(getDashboard.rejected, (state) => {
      state.isError = true
    })
  },
})

export const dashboardActions = {
  ...dashboard.actions,
  getDashboard,
}
export default dashboard.reducer
