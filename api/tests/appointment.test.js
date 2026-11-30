
const request = require("supertest");
const { test, expect, describe, afterEach, after } = require("node:test");
const assert = require('node:assert');
// const { createPrisma } = require('../lib/prisma.js');
// const createApp = require('../app.js');
const express = require('express');
const app = express();
const queueRouter = require('../routes/queueRouter.js')
require("dotenv").config();

app.use('/api/queue', queueRouter);


describe('queue API', () => {
    test('GET /api/queue/getQueue', async() => {
        const response = await request(app)
            .get('/api/queue/getQueue');

        assert.equal(response.status, 200);
        assert.equal(Array.isArray(response.body), true);
    })
})

