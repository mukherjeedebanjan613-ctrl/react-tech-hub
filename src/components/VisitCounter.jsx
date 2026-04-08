import React from 'react'
import { VISIT_COOKIE, getCookie, setCookie } from '../utils/storage'

class VisitCounter extends React.Component {
  constructor(props) {
    super(props)
    this.state = { count: 0 }
  }

  componentDidMount() {
    const current = Number.parseInt(getCookie(VISIT_COOKIE), 10)
    const next = Number.isNaN(current) ? 1 : current + 1
    setCookie(VISIT_COOKIE, String(next), 365)
    this.setState({ count: next })
  }

  render() {
    return <p className="visit-pill">Site visits: {this.state.count}</p>
  }
}

export default VisitCounter
