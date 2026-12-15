import styles from './Appointment.module.css'
import formStyles from './Form.module.css'
import { useContext, useState, useEffect } from 'react';
const url = import.meta.env.VITE_API_URL;
import { useNavigate } from 'react-router-dom'

const timeSlots = [
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "01:00 PM",
    "01:30 PM",
    "02:00 PM",
    "02:30 PM",
    "03:00 PM",
    "03:30 PM" ,
    "04:00 PM",
    "04:30 PM",
]


const Appointment = () => {
    const navigate = useNavigate();
    const [bookedAppointments, setBookedAppointments] = useState([])
    const [selectedDate, setSelectedDate] = useState("")
    const today = new Date();

    //set max date to today + 60 days
    const maxDate = new Date();
    maxDate.setDate(today.getDate() + 60);

    //load all booked appointments
    useEffect(() => {
        const getAllAppointments = async () => {
            const response = await fetch(`${url}/api/appointment/getAllAppointments`);
            const data = await response.json();
            setBookedAppointments(data);
        }
        getAllAppointments();
    }, [])

    //changes available time based on date chosen
    const handleDateChange = (e) => {
        setSelectedDate(e.target.value);

        const availableTimes = timeSlots.filter(time =>
            !bookedAppointments.some(
                appointment => appointment.appointmentDate === selectedDate &&
                    appointment.appointmentTime === time
            ))
    }


    //book an appointment
    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const appointmentInfo = {
            "name" : formData.get("name"),
            "phoneNumber" : formData.get("phoneNumber"),
            "date" : formData.get("date"),
            "time" : formData.get("time"),
        }
        const response = await fetch(`${url}/api/appointments`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(appointmentInfo),
        })

        const data = await response.json();
        console.log(data);
        navigate('/appointment/confirm', {
            state: { appointmentInfo }
        })
    }



    return (
        <div id={styles.Appointment}>
            <h1>Schedule Appointment</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Name:<input type="text" name='name'/></label>
                <label htmlFor="phoneNumber">Phone Number:<input type="text" name='phoneNumber'/></label>
                <label htmlFor="date">Date:<input type="date"
                                                  name='date'
                                                  min={today.toISOString().split('T')[0]}
                                                  max={maxDate.toISOString().split('T')[0]}
                                                  onChange={handleDateChange} required/></label>
                <label htmlFor="time">Time:<input type="time" name='time' required/></label>

                <button>Submit</button>
            </form>
        </div>
    )
}

export default Appointment;