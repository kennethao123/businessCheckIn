import styles from './EditAppointments.module.css'
import cardStyles from './Card.module.css'
import { useEffect, useState } from "react";
const url = import.meta.env.VITE_API_URL;

const EditAppointments = () => {

    const [appointments, setAppointments] = useState([]);

    //sort with localCompare
    const sortDateAndTime = (data) => {
        data.sort((a, b) => {
            const convertTo24Hour = (time) => {
                const [ clock, period ] = time.split(" ");
                let [hours, minutes] = clock.split(":").map(Number);

                if (period === "PM" && hours !== 12) hours += 12;
                if (period === "AM" && hours === 12) hours = 0;

                return hours * 60 + minutes;
            }
            const dateA = a.appointmentDate + "T" + convertTo24Hour(a.appointmentTime);
            const dateB = b.appointmentDate + "T" + convertTo24Hour(b.appointmentTime);

            return dateA.localeCompare(dateB);
        })

        return data;
    }

    useEffect(() => {
        const fetchAppointments = async () => {
            const response = await fetch(`${url}/api/appointment/getAllAppointments`)
            const data = await response.json();

            //sort date and time chronological
            sortDateAndTime(data)
            setAppointments(data);
        }

        fetchAppointments();
    }, [])

    const handleClick = async (appointmentId) => {
        const response = await fetch(`${url}/api/appointment/deleteAppointment/${appointmentId}`, {
            method: "DELETE",
        });

        if (response.ok) {
            setAppointments(prevAppointments =>
                prevAppointments.filter(appointment => appointment.id !== appointmentId));
        }
    }

    return (
        <div id={styles.EditAppointments}>
            <h1>Edit Appointments</h1>
            <div className={styles.container}>
                {appointments.map((appointment) => (
                    <div key={appointment.id} className={cardStyles.card}>
                        <p>Name: {appointment.name}</p>
                        <p>Phone Number: {appointment.phoneNumber}</p>
                        <p>Appointment Date: {appointment.appointmentDate}</p>
                        <p>Time: {appointment.appointmentTime}</p>
                        <button onClick={() => handleClick(appointment.id)}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default EditAppointments;