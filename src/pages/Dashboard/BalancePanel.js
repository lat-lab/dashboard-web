import React from 'react'
import classNames from 'classnames'
import {formatEnergy, formatValue, hasValue} from '../../helpers'
import {SectionCard} from '../../components'

// 막대 안에 글자를 넣을 수 있는 최소 비율(%). 이보다 좁으면 막대 아래 설명에서만 보여준다
//  (가장 좁은 화면 1280px 에서 글자가 잘리지 않는 폭. RE 공급 문구가 더 길다)
const RE_LABEL_MIN_SHARE = 36
const GRID_LABEL_MIN_SHARE = 18

// 실시간 수급 밸런스: 산단 집합수요 = RE 공급 + 한전 수전
function BalancePanel({balance}) {
  const hasBalance = hasValue(balance?.demandKw) && balance.demandKw > 0
  const reShare = hasBalance ? Math.min(((balance.reSupplyKw || 0) / balance.demandKw) * 100, 100) : 0
  const gridShare = hasBalance ? 100 - reShare : 0
  const basisText = balance?.supplyBasis === 'DEMAND' ? '산단 집합수요' : '발전소 공급'

  return (
    <SectionCard className="balance_panel" title="실시간 수급 밸런스" right="산단 집합수요 = RE 공급 + 한전 수전">
      <div className="tiles grid">
        <div className="tile">
          <p className="label">산단 집합수요</p>
          <p className="value blue">
            <b>{formatEnergy(balance?.demandKw)}</b> kW
          </p>
        </div>
        <div className="tile">
          <p className="label">수전</p>
          <p className="value red">
            <b>{formatEnergy(balance?.gridKw)}</b> kW
          </p>
        </div>
        <div className="tile">
          <p className="label">역송</p>
          <p className="value green">
            <b>{formatEnergy(balance?.reverseKw)}</b> kW
          </p>
        </div>
        <div className="tile">
          <p className="label">RE 충당률</p>
          <p className="value orange">
            <b>{formatValue(balance?.reRate, 1)}</b> %
          </p>
        </div>
      </div>

      <p className="mix_title">
        수급 구성 (집합수요 {formatEnergy(balance?.demandKw)} kW 기준
        {balance && ` · RE 공급 = ${basisText}의 ${formatValue(balance.supplyRatio, 0)}%`})
      </p>
      <div className="mix_bar flex">
        {hasBalance && (
          <>
            {/* RE 공급이 0 이면 칸을 그리지 않는다. 글자가 들어가지 않는 좁은 칸은 색만 보여준다 */}
            {reShare > 0 && (
              <div className={classNames('segment re', {labeled: reShare >= RE_LABEL_MIN_SHARE})} style={{width: `${reShare}%`}}>
                {reShare >= RE_LABEL_MIN_SHARE && `발전소 RE 공급 ${formatEnergy(balance.reSupplyKw)} kW`}
              </div>
            )}
            {gridShare > 0 && (
              <div className={classNames('segment grid_power', {labeled: gridShare >= GRID_LABEL_MIN_SHARE})}>
                {gridShare >= GRID_LABEL_MIN_SHARE && `한전 ${formatEnergy(balance.gridKw)}`}
              </div>
            )}
          </>
        )}
      </div>
      <ul className="mix_legend flex">
        <li>
          <i className="key re" />
          발전소 RE 공급 <b>{formatEnergy(balance?.reSupplyKw)} kW</b>
        </li>
        <li>
          <i className="key grid_power" />
          한전 수전 <b>{formatEnergy(balance?.gridKw)} kW</b>
        </li>
      </ul>
    </SectionCard>
  )
}

export default BalancePanel
