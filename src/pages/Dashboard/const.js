// 차트 색 (화면설계서). 글자 색이 아니라 선·막대에만 쓴다
export const COLOR = {
  generation: '#f29b45', // 발전
  demand: '#2f6b9f', // 집합수요
  grid: '#9aa5b1', // 한전 Net 수전
  ink: '#1f2933',
  sub: '#6b7785',
  line: '#e3e9f0',
}

// 차트 공통 모양: 옅은 눈금선, 작은 글자, 애니메이션 없음(1분마다 다시 그려도 깜빡이지 않게)
export const CHART_FONT = 'Pretendard Variable, Malgun Gothic, sans-serif'

export const baseChartOptions = () => ({
  title: {text: null},
  credits: {enabled: false},
  accessibility: {enabled: false},
  chart: {
    animation: false,
    backgroundColor: 'transparent',
    spacing: [8, 4, 4, 0],
    style: {fontFamily: CHART_FONT},
  },
  plotOptions: {series: {animation: false}},
})

// 가로축: 15분 구간 시각. 글자가 겹치지 않게 12개 안팎만 보여준다
export const timeAxis = (times) => ({
  categories: times,
  tickInterval: Math.max(1, Math.ceil(times.length / 12)),
  tickLength: 0,
  lineColor: '#cfd8e3',
  labels: {style: {color: COLOR.sub, fontSize: '11px'}, rotation: -45},
})

export const valueAxis = () => ({
  title: {text: null},
  min: 0,
  gridLineColor: COLOR.line,
  labels: {style: {color: COLOR.sub, fontSize: '11px'}},
})

export const tooltipStyle = {
  backgroundColor: '#ffffff',
  borderColor: '#cfd8e3',
  borderRadius: 6,
  shadow: false,
  style: {color: COLOR.ink, fontSize: '12px'},
}
