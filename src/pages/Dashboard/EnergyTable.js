import React from 'react'
import {formatEnergy} from '../../helpers'
import {SectionCard} from '../../components'

// 에너지량 (kWh): 금일·당월의 발전량, 집합수요량, 한전계통 Net 수전량
function EnergyTable({energy}) {
  const rows = [
    {name: '금일', value: energy?.today},
    {name: '당월', value: energy?.month},
  ]

  return (
    <SectionCard className="energy_panel" title="에너지량 (kWh)">
      <table className="energy_table">
        <thead>
          <tr>
            <th scope="col">구분</th>
            <th scope="col">발전량</th>
            <th scope="col">집합수요량</th>
            <th scope="col">한전계통 Net 수전량</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <th scope="row">{row.name}</th>
              <td className="orange">{formatEnergy(row.value?.generationKwh)}</td>
              <td className="blue">{formatEnergy(row.value?.demandKwh)}</td>
              <td>{formatEnergy(row.value?.netGridKwh)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </SectionCard>
  )
}

export default EnergyTable
