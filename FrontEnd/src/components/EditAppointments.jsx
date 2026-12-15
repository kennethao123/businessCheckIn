import styles from './EditAppointments.module.css'
import { useEffect, useState } from "react";

const EditAppointments = () => {

    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        const fetchAppointments = async () => {
            const response = await fetch(`${url}/api/appointment/getAllAppointments`)
            const data = await response.json();
            console.log(data);
            setAppointments(data);
        }

        fetchAppointments();
    }, [])

    return (
        <div id={styles.EditAppointments}>
            <h1>Edit Appointments</h1>
            <div className={styles.container}>

            </div>
        </div>
    )
}