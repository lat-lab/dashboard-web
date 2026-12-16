import React from 'react'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import {routerData} from './const'

// 대시보드는 화면이 한 장이다. 주소는 '/' 하나만 쓴다
export default function App(props) {
  const router = createBrowserRouter(routerData)
  return <RouterProvider router={router} />
}
