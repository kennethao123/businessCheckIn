

const allAppointmentsGet = async (req, res) => {
    const prisma = req.prisma;
    const response = await prisma.findMany();
    return response.json();
}

module.exports = {
    allAppointmentsGet,

};