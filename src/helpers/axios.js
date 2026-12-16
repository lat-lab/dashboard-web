import axios from 'axios'

// 대시보드는 로그인이 없어 토큰을 다루지 않는다. 호출 방식만 ems-web 과 같게 둔다
export default class Axios {
  static instance = null

  constructor() {
    // 서버가 응답 없이 멈추면 20초 뒤 실패로 처리한다 (1분마다 다시 조회하므로 요청이 쌓이지 않게)
    this.session = axios.create({timeout: 20 * 1000})
  }

  static getInstance() {
    if (Axios.instance === null) {
      Axios.instance = new Axios()
    }
    return this.instance
  }

  get = (...params) => this.session.get(...params)
}
