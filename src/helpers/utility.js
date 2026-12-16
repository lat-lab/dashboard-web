import moment from 'moment'

// 서버 오류 응답을 화면에서 같은 모양으로 다룰 수 있게 한다
//  - 서버가 준 응답({status, code, data:{code, ko, en}})이 있으면 그대로
//  - 서버가 응답하지 않을 때(네트워크 오류 등)는 data 가 null
export const toRejectValue = (e) =>
  e.response && e.response.data && typeof e.response.data === 'object'
    ? e.response.data
    : {status: 'ERROR', code: e.response ? e.response.status : 0, data: null}

// ---------- 화면 표시용 ----------
// 값이 없는 항목에 쓰는 표시
export const EMPTY_TEXT = '—'

export const hasValue = (value) =>
  value !== null && value !== undefined && value !== '' && !Number.isNaN(Number(value))

// 숫자를 정해진 소수 자릿수로, 천 단위 쉼표를 넣어 보여준다. 값이 없으면 '—'
export const formatValue = (value, digits = 0) => {
  if (!hasValue(value)) return EMPTY_TEXT
  const [integer, fraction] = Number(value).toFixed(digits).split('.')
  const withComma = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return fraction ? `${withComma}.${fraction}` : withComma
}

// 전력(kW)·전력량(kWh): 100 이상은 정수, 그보다 작으면 소수 1자리 (작은 발전 값이 0 으로 뭉개지지 않게)
export const formatEnergy = (value) => {
  if (!hasValue(value)) return EMPTY_TEXT
  return formatValue(value, Math.abs(Number(value)) >= 100 ? 0 : 1)
}

// 일시 표기: 'YYYY-MM-DD HH:mm'. 값이 없으면 '—'
export const formatDateTime = (value) => (value ? moment(value).format('YYYY-MM-DD HH:mm') : EMPTY_TEXT)
