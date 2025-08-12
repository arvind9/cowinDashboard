// Write your code here
import {Legend, PieChart, Pie, Cell} from 'recharts'
import './index.css'

const VaccinationByAge = props => {
  const {vaccinationByAge} = props

  const colorForAge = ['#5a8dee', '#a3df9f', '#2cc6c6']

  return (
    <>
      <h1 className="vc">Vaccination By Age</h1>
      <PieChart width={730} height={250}>
        <Pie
          data={vaccinationByAge}
          dataKey="count"
          nameKey="age"
          cx="50%"
          cy="50%"
        >
          {vaccinationByAge.map((each, index) => (
            <Cell fill={colorForAge[index]} name={each.age} />
          ))}
        </Pie>
        <Legend verticalAlign="bottom" />
      </PieChart>
    </>
  )
}

export default VaccinationByAge
