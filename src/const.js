import React from 'react'
import {Navigate} from 'react-router-dom'
import {DashboardView} from './pages'

export const SERVICE_NAME = 'RE100 중계거래 통합관제'

// 화면 자동 갱신 주기: 1분 (값은 15분마다 바뀌지만, 새 구간이 올라오면 곧 반영되게 한다)
export const REFRESH_INTERVAL = 60 * 1000

// 라우팅 정의: 대시보드 한 장
export const routerData = [
  {
    path: '/',
    element: <DashboardView />,
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]
