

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
        const response = await prisma.appointment.create({
            data: {

            }
        })

    } catch (error) {
        console.log('add appointment error:', error);
        res.status(500).json({error: error.message});
    }
}

module.exports = {
    allAppointmentsGet,

};