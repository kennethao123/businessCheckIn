

const allAppointmentsGet = async (req, res) => {
    try {
        const prisma = req.prisma;
        const response = await prisma.appointment.findMany();
        res.json(response);
    } catch (error) {
        console.log('appointment get error:', error);
        res.status(500).json({error: error.message});
    }

}

const addAppointmentPost = async (req, res) => {
    try {
        const prisma = req.prisma;
        console.log('addAppointmentPost');
        console.log('BODY:', req.body);
        console.log('appointmentTime:', req.body.appointmentTime);
        console.log('TYPE:', typeof req.body.appointmentTime);
        const response = await prisma.appointment.create({
            data: {
                name : req.body.name,
                appointmentTime : req.body.appointmentTime,
                appointmentDate: req.body.appointmentDate,
                phoneNumber : req.body.phoneNumber,
            }
        })
        res.json(response);
    } catch (error) {
        console.log('add appointment error:', error);
        res.status(500).json({error: error.message});
    }
}

const appointmentDelete = async (req, res) => {
    const prisma = req.prisma;
    const response = await prisma.appointment.delete({
        where: {
            id: Number(req.params.id),
        }
    })

    res.json(response);
}

module.exports = {
    allAppointmentsGet,
    addAppointmentPost,
    appointmentDelete,
};