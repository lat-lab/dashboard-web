import React from 'react'
import classNames from 'classnames'

import './StatusDot.scss'

// 상태 표시 점. 색만으로 구분하지 않도록 화면에 보이지 않는 글자(정상/장애)를 함께 둔다
function StatusDot({status}) {
  const isFault = status !== 'NORMAL'
  return (
    <i className={classNames('status_dot', {fault: isFault})} role="img" aria-label={isFault ? '장애' : '정상'} />
  )
}

export default StatusDot
