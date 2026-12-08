const express = require("express");
const appointmentRouter = express.Router();
const appointmentController = require("../controllers/appointmentController.js");


appointmentRouter.get('/getAllAppointments', appointmentController.allAppointmentsGet)

module.exports = appointmentRouter;