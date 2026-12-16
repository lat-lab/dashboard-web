import Axios from '../helpers/axios'
import APIConfig from './api.config'

// 통합관제 화면 한 장의 값 (공급, 수급 밸런스, 수급 추이, 에너지량, 수용가)
export const getDashboard = () => Axios.getInstance().get(`${APIConfig.url}/dashboard`)
