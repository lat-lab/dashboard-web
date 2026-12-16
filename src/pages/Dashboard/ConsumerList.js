import React from 'react'
import {map, max} from 'lodash-es'
import {formatEnergy, hasValue} from '../../helpers'
import {SectionCard, StatusDot} from '../../components'

// 수요 · RE100 수용가: 산단 전체 수요와 수용가별 현재 수요, 금일·당월 사용량
function ConsumerList({demand}) {
  const consumers = demand?.consumers || []
  // 막대 길이는 가장 큰 수용가를 100% 로 한 비율
  const maxKw = max(map(consumers, (item) => (hasValue(item.currentKw) ? item.currentKw : 0))) || 0

  return (
    <SectionCard
      className="consumer_panel"
      title="수요 · RE100 수용가"
      right={demand && `${demand.complexName} ${demand.siteCount}개소`}>
      <div className="total flex flex_space_between flex_vertical_center">
        <span>산단 전체 수요</span>
        <p>
          <b>{formatEnergy(demand?.totalKw)}</b> kW
        </p>
      </div>

      <div className="consumer_table flex_column flex_grow">
        <div className="consumer_row head">
          <span>수용가</span>
          <span className="right">현재 수요 (kW)</span>
          <span className="right">금일 kWh</span>
          <span className="right">당월 kWh</span>
        </div>
        {map(consumers, (item) => (
          <div className="consumer_row" key={item.name}>
            <span className="name flex flex_vertical_center gap_8">
              <StatusDot status={item.status} />
              <b>{item.name}</b>
            </span>
            <span className="current flex flex_vertical_center gap_8">
              <span className="bar">
                <i style={{width: `${maxKw > 0 && hasValue(item.currentKw) ? (item.currentKw / maxKw) * 100 : 0}%`}} />
              </span>
              <b>{formatEnergy(item.currentKw)}</b>
            </span>
            <span className="right">{formatEnergy(item.todayKwh)}</span>
            <span className="right">{formatEnergy(item.monthKwh)}</span>
          </div>
        ))}
      </div>

      <p className="status_legend flex flex_vertical_center gap_12">
        <span className="flex flex_vertical_center gap_6">
          <StatusDot status="NORMAL" /> 정상
        </span>
        <span className="flex flex_vertical_center gap_6">
          <StatusDot status="FAULT" /> 장애
        </span>
      </p>
    </SectionCard>
  )
}

export default ConsumerList
