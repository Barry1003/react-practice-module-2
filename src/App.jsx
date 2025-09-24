import { BiCalendar } from "react-icons/bi"
import Search from "../component/Search"
import AddAppointment from "../component/AddAppointment" 
import AppointmentInfo from "../component/AppointmentInfo"
import appointmentList from "./data.json"
import React, { useCallback, useEffect } from 'react' 

function App() {
  let[appointmentData, setAppointmentData] = React.useState([])
  let [query, setQuery] = React.useState('')
  const fetchData = useCallback(() => {
    fetch('./data.json')
    .then(response => response.json())
    .then(data => setAppointmentData(data))
  }, [])
  useEffect(() => {
    fetchData()
  }, [fetchData])
  
  console.log(appointmentData)  
    const filterAppointments =  appointmentData.filter(
      item =>{
        return(
          item.PetName.toLowerCase().includes(query.toLowerCase()) ||
          item.OwnerName.toLowerCase().includes(query.toLowerCase()) ||
          item.AptDate.toLowerCase().includes(query.toLowerCase())
        )
      }
    )
  return (
    <div className="App container mx-auto mt-3 font-thin">
      <h1 className="text-5xl mb-3">
        <BiCalendar className="inline-block text-red-400 align-top" />Your Appointments</h1>
      <AddAppointment />
      <Search query={query} onQueryChange={setQuery(query)} />

      <ul className="divide-y divide-gray-200">
        {filterAppointments
          .map(appointment => (
            <AppointmentInfo key={appointment.id}
              appointment={appointment}

              onDeleteAppointment={
                appointmentId => {
                  setAppointmentData(
                    appointmentList.filter(appointment => appointment.id !== appointmentId)
                  )
                }
              }
            />
          ))
        }
      </ul>
    </div>
  );
}

export default App;