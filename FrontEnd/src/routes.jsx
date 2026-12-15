
import App from './App.jsx'
import ErrorPage from "./components/ErrorPage.jsx"
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Gallery from './components/Gallery.jsx'
import Checkin from './components/Checkin.jsx'
import Login from './components/Login.jsx'
import Queue from './components/Queue.jsx'
import Appointment from "./components/Appointment.jsx";
import AppointmentConfirmation from "./components/AppointmentConfirmation.jsx";
import EditAppointments from './components/EditAppointments.jsx'

const routes = [
    {
        path: '/',
        element: <App/>,
        errorElement: <ErrorPage/>,
        children: [
            {
                index: true,
                element: <Home/>
            },
            {
                path: '/about',
                element: <About/>
            },
            {
                path: '/contact',
                element: <Contact/>
            },
            {
                path: '/projects',
                element: <Gallery/>
            },
            {
                path: '/checkin',
                element: <Checkin/>
            },
            {
                path: '/login',
                element: <Login/>
            },
            {
                path: '/queue',
                element: <Queue/>
            },
            {
                path: '/appointment',
                element: <Appointment/>
            },
            {
                path: '/appointment/confirm',
                element: <AppointmentConfirmation/>
            },
            {
                path: '/editAppointments',
                element: <EditAppointments/>
            }
        ]
    }
]

export default routes;