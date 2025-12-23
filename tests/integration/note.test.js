import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../../src/app.js';
import { NoteModel } from '../../src/infrastructure/models/note.model.js';
import { generateAccessToken } from '../../src/infrastructure/services/jwt.service.js';

let mongoServer;
let token;
let userId = new mongoose.Types.ObjectId();

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);

    token = generateAccessToken({ id: userId.toString() });
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

describe('Notes API', () => {
    beforeEach(async () => {
        await NoteModel.deleteMany({});
    });

    it('should create a new note', async () => {
        const res = await request(app)
            .post('/notes')
            .set('Authorization', `Bearer ${token}`)
            .send({
                title: 'Test Note',
                content: '<p>Test Content</p>'
            });

        expect(res.statusCode).toEqual(200);
        expect(res.body.note.title).toEqual('Test Note');
    });

    it('should get all notes for a user', async () => {
        await NoteModel.create({
            title: 'Note 1',
            content: 'Content 1',
            ownerId: userId
        });

        const res = await request(app)
            .get('/notes')
            .set('Authorization', `Bearer ${token}`);

        expect(res.statusCode).toEqual(200);
        expect(res.body.length).toEqual(1);
    });

    it('should search for notes', async () => {
        await NoteModel.create({
            title: 'Apple',
            content: 'Fruit',
            ownerId: userId
        });
        await NoteModel.create({
            title: 'Banana',
            content: 'Fruit',
            ownerId: userId
        });

        const res = await request(app)
            .get('/notes?search=Apple')
            .set('Authorization', `Bearer ${token}`);

        expect(res.statusCode).toEqual(200);
        expect(res.body.length).toEqual(1);
        expect(res.body[0].title).toEqual('Apple');
    });

    it('should get a note by id', async () => {
        const note = await NoteModel.create({
            title: 'Specific Note',
            content: 'Specific Content',
            ownerId: userId
        });

        const res = await request(app)
            .get(`/notes/${note._id}`)
            .set('Authorization', `Bearer ${token}`);

        expect(res.statusCode).toEqual(200);
        expect(res.body.title).toEqual('Specific Note');
    });
});
