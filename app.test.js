const request = require('supertest');
const app = require('./app');

describe('Homework API', () => {
    it('should list all homeworks', async () => {
        const res = await request(app).get('/api/homework');
        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBeTruthy();
    });

    it('should add a new homework', async () => {
        const newHomework = { title: 'Test Ödevi', description: 'Açıklama' };
        const res = await request(app)
            .post('/api/homework')
            .send(newHomework);
        expect(res.statusCode).toEqual(201);
        expect(res.body.title).toBe(newHomework.title);
    });

    it('should toggle homework status', async () => {
        const res = await request(app).patch('/api/homework/1');
        expect(res.statusCode).toEqual(200);
        expect(res.body.completed).toBe(true);
    });
});
