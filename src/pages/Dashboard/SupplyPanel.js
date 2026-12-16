import React from 'react'
import classNames from 'classnames'
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official'
import {map} from 'lodash-es'
import {formatEnergy, formatValue, hasValue} from '../../helpers'
import {SectionCard} from '../../components'
import {COLOR, baseChartOptions, timeAxis, valueAxis, tooltipStyle} from './const'

const STATUS_TEXT = {NORMAL: '정상', PARTIAL: '일부 장애', FAULT: '장애'}

// 공급 · A 발전소: 출력률, 현재 출력, 금일·당월 발전량, 역송, 발전 추이
function SupplyPanel({supply, trend}) {
  const rate = hasValue(supply?.outputRate) ? Math.min(Math.max(supply.outputRate, 0), 100) : 0
  const faultSites = supply?.faultSites || []

  const options = React.useMemo(() => {
    const times = map(trend, 'time')
    return {
      ...baseChartOptions(),
      // 칸이 좁아 15분 막대(하루 96개)는 너무 가늘어진다. 선 아래를 옅게 채운 면 그래프로 그린다
      chart: {...baseChartOptions().chart, type: 'area'},
      legend: {enabled: false},
      xAxis: {...timeAxis(times), crosshair: {color: '#cfd8e3', width: 1}},
      yAxis: valueAxis(),
      tooltip: {...tooltipStyle, valueDecimals: 1, valueSuffix: ' kW'},
      plotOptions: {
        series: {animation: false},
        area: {
          color: COLOR.generation,
          fillOpacity: 0.22,
          lineWidth: 2,
          marker: {enabled: false, symbol: 'circle', radius: 4, states: {hover: {enabled: true}}},
          states: {hover: {lineWidth: 2}},
        },
      },
      series: [{name: '발전', data: map(trend, (item) => (hasValue(item.generationKw) ? item.generationKw : null))}],
    }
  }, [trend])

  return (
    <SectionCard
      className="supply_panel"
      title={`공급 · ${supply?.plantName || 'A 발전소'}`}
      right={
        supply && (
          <span
            className={classNames('status_pill', supply.status.toLowerCase())}
            title={faultSites.length > 0 ? `장애: ${faultSites.join(', ')}` : undefined}>
            {STATUS_TEXT[supply.status]}
            {supply.status === 'PARTIAL' && ` ${faultSites.length}/${supply.siteCount}`}
          </span>
        )
      }>
      <div className="output flex flex_vertical_center">
        <div className="donut flex center" style={{'--rate': rate}}>
          <div className="donut_hole flex_column center">
            <b>{formatValue(supply?.outputRate, 0)}%</b>
            <span>출력률</span>
          </div>
        </div>
        <div className="output_text">
          <p className="label">현재 출력</p>
          <p className="value">
            <b>{formatEnergy(supply?.currentKw)}</b> kW
          </p>
          <p className="sub">설비용량 {formatEnergy(supply?.capacityKw)} kW</p>
          <p className="sub">금일 최대 {formatEnergy(supply?.todayMaxKw)} kW</p>
        </div>
      </div>

      <dl className="stat_rows">
        <div className="stat_row flex flex_space_between flex_vertical_center">
          <dt>금일 발전량</dt>
          <dd>{formatEnergy(supply?.todayKwh)} kWh</dd>
        </div>
        <div className="stat_row flex flex_space_between flex_vertical_center">
          <dt>당월 발전량</dt>
          <dd>{formatEnergy(supply?.monthKwh)} kWh</dd>
        </div>
        <div className="stat_row flex flex_space_between flex_vertical_center">
          <dt>ToGridPower (역송)</dt>
          <dd>{formatEnergy(supply?.toGridKw)} kW</dd>
        </div>
      </dl>

      <h3 className="chart_title">발전 추이 (kW, 15분)</h3>
      <div className="chart_box">
        <HighchartsReact highcharts={Highcharts} options={options} containerProps={{className: 'chart_fill'}} />
      </div>
    </SectionCard>
  )
}

export default SupplyPanel
