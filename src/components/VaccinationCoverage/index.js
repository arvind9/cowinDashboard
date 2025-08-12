// Write your code here
import {BarChart, Bar, XAxis, YAxis, Tooltip, Legend} from 'recharts'
import './index.css'

const VaccinationCoverage = props => {
  const {last7DaysVaccination} = props
  return (
    <>
      <h1 className="vc">Vaccination Coverage</h1>
      <BarChart width={750} height={350} data={last7DaysVaccination}>
        <XAxis dataKey="vaccine_date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="dose_1" fill="#5a8dee" radius={[7, 7, 0, 0]} />
        <Bar dataKey="dose_2" fill="#f54394" radius={[5, 5, 0, 0]} />
      </BarChart>
    </>
  )
}

export default VaccinationCoverage
