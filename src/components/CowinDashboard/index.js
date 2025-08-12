// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import VaccinationCoverage from '../VaccinationCoverage'
import VaccinationByGender from '../VaccinationByGender'
import VaccinationByAge from '../VaccinationByAge'

import './index.css'

const apiResult = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class CowinDashboard extends Component {
  state = {apiStatus: apiResult.initial, cowinData: []}

  componentDidMount() {
    this.getCowinData()
  }

  getCowinData = async () => {
    this.setState({apiStatus: apiResult.inProgress})
    const url = 'https://apis.ccbp.in/covid-vaccination-data'

    const response = await fetch(url)
    if (response.ok) {
      const data = await response.json()

      const updatedData = {
        last7DaysVaccination: data.last_7_days_vaccination,
        vaccinationByAge: data.vaccination_by_age,
        vaccinationByGender: data.vaccination_by_gender,
      }
      this.setState({apiStatus: apiResult.success, cowinData: updatedData})
    } else {
      this.setState({apiStatus: apiResult.failure})
      this.renderFailureView()
    }
  }

  renderVaccinationView = () => {
    const {cowinData} = this.state
    const {
      last7DaysVaccination,
      vaccinationByAge,
      vaccinationByGender,
    } = cowinData
    return (
      <div className="bg">
        <div className="bg-all">
          <div className="logo-name">
            <img
              src="https://assets.ccbp.in/frontend/react-js/cowin-logo.png"
              alt="website logo"
              className="logo"
            />
            <p className="heading">Co-WIN</p>
          </div>
          <div>
            <h1 className="sub-heading">CoWIN Vaccination in India</h1>
            <div className="chart">
              <VaccinationCoverage
                key={last7DaysVaccination.vaccine_date}
                last7DaysVaccination={last7DaysVaccination}
              />
            </div>
            <div className="chart">
              <VaccinationByGender
                key={vaccinationByGender.gender}
                vaccinationByGender={vaccinationByGender}
              />
            </div>
            <div className="chart">
              <VaccinationByAge
                key={vaccinationByAge.age}
                vaccinationByAge={vaccinationByAge}
              />
            </div>
          </div>
        </div>
      </div>
    )
  }

  renderLoadingView = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height={80} width={80} />
    </div>
  )

  renderFailureView = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
        alt="failure view"
      />
      <h1>Something went wrong</h1>
    </div>
  )

  renderCowinDashboard = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiResult.success:
        return this.renderVaccinationView()
      case apiResult.failure:
        return this.renderFailureView()
      case apiResult.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return <div>{this.renderCowinDashboard()}</div>
  }
}

export default CowinDashboard
