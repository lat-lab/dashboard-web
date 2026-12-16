import React from 'react'
import classNames from 'classnames'

import './SectionCard.scss'

// 대시보드의 영역 한 칸 (제목 줄 + 본문)
//  - title: 영역 이름, right: 제목 줄 오른쪽 자리(보조 문구, 상태 표시)
function SectionCard({title, right, className, children}) {
  return (
    <section className={classNames('section_card flex_column', className)}>
      <div className="section_head flex flex_space_between flex_vertical_center">
        <h2 className="section_title">{title}</h2>
        {right && <div className="section_right">{right}</div>}
      </div>
      <div className="section_body flex_column flex_grow">{children}</div>
    </section>
  )
}

export default SectionCard
