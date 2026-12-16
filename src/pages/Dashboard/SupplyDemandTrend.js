import React from 'react'
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official'
import {map} from 'lodash-es'
import {hasValue} from '../../helpers'
import {SectionCard} from '../../components'
import {COLOR, baseChartOptions, timeAxis, valueAxis, tooltipStyle} from './const'

// 선 이름과 색 (화면설계서의 범례 순서)
//  - 수전 선은 점선으로 그려, 집합수요 선과 거의 겹칠 때도 둘 다 보이게 한다
const LINES = [
  {key: 'generationKw', name: '발전량', color: COLOR.generation, zIndex: 3},
  {key: 'demandKw', name: '집합수요', color: COLOR.demand, zIndex: 1},
  {key: 'gridKw', name: '한전 Net 수전', color: COLOR.grid, zIndex: 2, dashStyle: 'ShortDash'},
]

// 금일 수급 추이 (kW, 15분 demand)
function SupplyDemandTrend({trend}) {
  const options = React.useMemo(() => {
    const times = map(trend, 'time')
    return {
      ...baseChartOptions(),
      chart: {...baseChartOptions().chart, type: 'line'},
      xAxis: {...timeAxis(times), crosshair: {width: 1, color: '#9aa5b1', dashStyle: 'Dash'}},
      yAxis: valueAxis(),
      legend: {
        align: 'center',
        verticalAlign: 'bottom',
        symbolWidth: 28,
        itemStyle: {color: COLOR.ink, fontSize: '12px', fontWeight: '400'},
      },
      // 한 구간에 세 값을 함께 보여준다 (선 위에 정확히 올리지 않아도 된다)
      tooltip: {...tooltipStyle, shared: true, valueDecimals: 1, valueSuffix: ' kW'},
      plotOptions: {
        series: {animation: false, lineWidth: 2, marker: {enabled: false, symbol: 'circle', radius: 4}},
      },
      series: map(LINES, (line) => ({
        name: line.name,
        color: line.color,
        zIndex: line.zIndex,
        dashStyle: line.dashStyle,
        data: map(trend, (item) => (hasValue(item[line.key]) ? item[line.key] : null)),
      })),
    }
  }, [trend])

  return (
    <SectionCard className="trend_panel" title="금일 수급 추이 (kW, 15분 demand)">
      <div className="chart_box">
        <HighchartsReact highcharts={Highcharts} options={options} containerProps={{className: 'chart_fill'}} />
      </div>
    </SectionCard>
  )
}

export default SupplyDemandTrend
