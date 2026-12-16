import React from 'react'
import {formatDateTime, useInterval} from '../../helpers'
import {REFRESH_INTERVAL, SERVICE_NAME} from '../../const'
import SupplyPanel from './SupplyPanel'
import BalancePanel from './BalancePanel'
import SupplyDemandTrend from './SupplyDemandTrend'
import EnergyTable from './EnergyTable'
import ConsumerList from './ConsumerList'

import {useDispatch, useSelector, shallowEqual} from 'react-redux'
import {dashboardActions} from '../../actions/dashboard.action'

import './Dashboard.scss'

// RE100 중계거래 통합관제 (한 장)
//  왼쪽: 공급 · A 발전소 / 가운데: 실시간 수급 밸런스, 금일 수급 추이, 에너지량 / 오른쪽: 수요 · RE100 수용가
//  1분마다 새로 고침 없이 다시 조회한다. 조회에 실패하면 마지막으로 받은 값을 그대로 두고 안내만 띄운다
function DashboardView(props) {
  const dispatch = useDispatch()

  const {data, isError} = useSelector((state) => {
    return state['dashboard.action']
  }, shallowEqual)

  const getDashboard = () => dispatch(dashboardActions.getDashboard())

  React.useEffect(() => {
    getDashboard()
  }, [])

  useInterval(getDashboard, REFRESH_INTERVAL)

  return (
    <div className="dashboard_container dashboard_page flex_column">
      <header className="dashboard_header flex flex_space_between flex_vertical_center">
        <h1>{SERVICE_NAME}</h1>
        <p className="updated_at">업데이트 {formatDateTime(data?.updatedAt)}</p>
      </header>

      {isError && (
        <p className="load_error" role="alert">
          서버에서 값을 받지 못했습니다. 잠시 후 자동으로 다시 시도합니다.
        </p>
      )}

      <main className="dashboard_body grid flex_grow">
        <SupplyPanel supply={data?.supply} trend={data?.trend} />
        <div className="center_column grid">
          <BalancePanel balance={data?.balance} />
          <SupplyDemandTrend trend={data?.trend} />
          <EnergyTable energy={data?.energy} />
        </div>
        <ConsumerList demand={data?.demand} />
      </main>
    </div>
  )
}

export default DashboardView
