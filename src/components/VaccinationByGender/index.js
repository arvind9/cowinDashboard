// Write your code here
import {Legend, PieChart, Pie, Cell} from 'recharts'
import './index.css'

const VaccinationByGender = props => {
  const {vaccinationByGender} = props

  const colorForGender = ['#f54394', '#5a8dee', '#2cc6c6']

  return (
    <>
      <h1 className="vc">Vaccination By Gender</h1>
      <PieChart width={730} height={250}>
        <Pie
          data={vaccinationByGender}
          dataKey="count"
          nameKey="gender"
          cx="50%"
          cy="50%"
          startAngle={180}
          endAngle={0}
          innerRadius={40}
          outerRadius={80}
        >
          {vaccinationByGender.map((each, index) => (
            <Cell fill={colorForGender[index]} name={each.gender} />
          ))}
        </Pie>
        <Legend verticalAlign="bottom" />
      </PieChart>
    </>
  )
}

export default VaccinationByGender
