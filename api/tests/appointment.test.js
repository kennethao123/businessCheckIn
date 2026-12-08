require("dotenv").config();
const request = require("supertest");
const { test, expect, describe, afterEach, after } = require("node:test");
const assert = require('node:assert');
const createApp = require('../app.js');
const express = require('express');

const app = createApp(process.env);
const prisma = app.locals.prisma;

afterEach(async () => {
    await prisma.appointment.deleteMany();
})

after(async () => {
    await prisma.$disconnect();
    console.log('prisma disconnected');
})

test('GET /api/appointment/getAppointments', async() => {
    const response = await request(app)
        .get('/api/appointment/getAppointments');

    assert.equal(response.status, 200);
    assert.equal(Array.isArray(response.body), true);
})

test('adding appointment', async() => {
    const response = await request(app)
        .post('/api/appointment/setAppointment')
        .type('form')
        .send({
            'name' : 'a',
            'date' : '2026-11-29',
            'time' : '10:00 AM',
            'phoneNumber' : '1234567890'
        })

    assert.equal(response.body.name, 'a');
    assert.equal(response.body.phoneNumber, '1234567890');
    assert.equal(response.body.date, '2026-11-29');
})

test('deleting appointment', async() => {
    const response = await request(app)
        .post('/api/appointment/setAppointment')
        .type('form')
        .send({
            'name' : 'a',
            'date' : '2026-11-29',
            'time' : '10:00 AM',
            'phoneNumber' : '1234567890'
        })

    const login = await request(app)
        .post('/api/user/login')
        .type('form')
        .send({ 'username' : 'a', 'password' : 'a'})

    await request(app)
        .delete(`/api/appointment/deleteAppointment/${response.body.id}`)
        .set('Authorization', `Bearer ${login.body.token}`)

    const appointment = await prisma.queue.findUnique({
        where: {
            id: Number(response.body.id)
        }
    });

    assert.equal(appointment, null);
})

