
import styles from './appointmentConfirmation.module.css'
import { useLocation, Link } from 'react-router-dom';

const AppointmentConfirmation = () => {
    const location = useLocation();
    const { appointmentInfo } = location.state || {};

    return (
        <div id={styles.AppointmentConfirmation}>
            <h1>Confirmed Appointment!</h1>

            <div className={styles.container}>
                <h3 className={styles.info}>Name: {appointmentInfo.name}</h3>
                <h3 className={styles.info}>Phone Number: {appointmentInfo.phoneNumber}</h3>
                <h3 className={styles.info}>Date: {appointmentInfo.appointmentDate}</h3>
                <h3 className={styles.info}>Time: {appointmentInfo.appointmentTime}</h3>

            </div>

            <h3>Please call if you need to cancel</h3>

            <Link to={'/home'}>Home</Link>
        </div>
    )

}

export default AppointmentConfirmation;