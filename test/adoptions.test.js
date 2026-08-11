import chai from 'chai';
import mongoose from 'mongoose';
import supertest from 'supertest';

import app, { connectDB } from '../src/app.js';
import userModel from '../src/dao/models/User.js';
import petModel from '../src/dao/models/Pet.js';
import adoptionModel from '../src/dao/models/Adoption.js';
import { createHash } from '../src/utils/index.js';

const expect = chai.expect;
const requester = supertest(app);

describe('Functional tests - adoption.router.js', function () {
    this.timeout(15000);

    before(async function () {
        await connectDB();
    });

    beforeEach(async function () {
        await adoptionModel.deleteMany({});
        await petModel.deleteMany({});
        await userModel.deleteMany({});
    });

    after(async function () {
        await adoptionModel.deleteMany({});
        await petModel.deleteMany({});
        await userModel.deleteMany({});
        await mongoose.connection.close();
    });

    const createUser = async (overrides = {}) => {
        return userModel.create({
            first_name: 'Eithan',
            last_name: 'Test',
            email: `test-${Date.now()}-${Math.random()}@example.com`,
            password: await createHash('coder123'),
            ...overrides
        });
    };

    const createPet = async (overrides = {}) => {
        return petModel.create({
            name: 'Firulais',
            specie: 'Perro',
            birthDate: new Date('2020-01-01'),
            adopted: false,
            ...overrides
        });
    };

    describe('GET /api/adoptions', function () {
        it('debe devolver status 200 y un array de adopciones', async function () {
            const response = await requester.get('/api/adoptions');

            expect(response.statusCode).to.equal(200);
            expect(response.body.status).to.equal('success');
            expect(response.body.payload).to.be.an('array');
            expect(response.body.payload).to.have.length(0);
        });

        it('debe devolver las adopciones existentes', async function () {
            const user = await createUser();
            const pet = await createPet();

            await adoptionModel.create({
                owner: user._id,
                pet: pet._id
            });

            const response = await requester.get('/api/adoptions');

            expect(response.statusCode).to.equal(200);
            expect(response.body.payload).to.have.length(1);
            expect(response.body.payload[0]).to.have.property('_id');
        });
    });

    describe('GET /api/adoptions/:aid', function () {
        it('debe obtener una adopción existente por ID', async function () {
            const user = await createUser();
            const pet = await createPet();
            const adoption = await adoptionModel.create({
                owner: user._id,
                pet: pet._id
            });

            const response = await requester.get(`/api/adoptions/${adoption._id}`);

            expect(response.statusCode).to.equal(200);
            expect(response.body.status).to.equal('success');
            expect(response.body.payload._id).to.equal(adoption._id.toString());
        });

        it('debe responder 404 cuando la adopción no existe', async function () {
            const validNonexistentId = new mongoose.Types.ObjectId();

            const response = await requester.get(`/api/adoptions/${validNonexistentId}`);

            expect(response.statusCode).to.equal(404);
            expect(response.body.status).to.equal('error');
            expect(response.body.error).to.equal('Adoption not found');
        });

        it('debe responder 400 cuando el ID no tiene formato válido', async function () {
            const response = await requester.get('/api/adoptions/id-invalido');

            expect(response.statusCode).to.equal(400);
            expect(response.body.status).to.equal('error');
            expect(response.body.error).to.equal('Invalid adoption id');
        });
    });

    describe('POST /api/adoptions/:uid/:pid', function () {
        it('debe crear una adopción correctamente', async function () {
            const user = await createUser();
            const pet = await createPet();

            const response = await requester.post(`/api/adoptions/${user._id}/${pet._id}`);

            expect(response.statusCode).to.equal(200);
            expect(response.body.status).to.equal('success');
            expect(response.body.message).to.equal('Pet adopted');
            expect(response.body.payload).to.have.property('_id');

            const updatedPet = await petModel.findById(pet._id);
            const updatedUser = await userModel.findById(user._id);
            const savedAdoption = await adoptionModel.findOne({
                owner: user._id,
                pet: pet._id
            });

            expect(updatedPet.adopted).to.equal(true);
            expect(updatedPet.owner.toString()).to.equal(user._id.toString());
            expect(updatedUser.pets.map(item => item._id.toString()))
                .to.include(pet._id.toString());
            expect(savedAdoption).to.exist;
        });

        it('debe responder 404 cuando el usuario no existe', async function () {
            const nonexistentUserId = new mongoose.Types.ObjectId();
            const pet = await createPet();

            const response = await requester.post(
                `/api/adoptions/${nonexistentUserId}/${pet._id}`
            );

            expect(response.statusCode).to.equal(404);
            expect(response.body.error).to.equal('User not found');
        });

        it('debe responder 404 cuando la mascota no existe', async function () {
            const user = await createUser();
            const nonexistentPetId = new mongoose.Types.ObjectId();

            const response = await requester.post(
                `/api/adoptions/${user._id}/${nonexistentPetId}`
            );

            expect(response.statusCode).to.equal(404);
            expect(response.body.error).to.equal('Pet not found');
        });

        it('debe responder 400 cuando la mascota ya fue adoptada', async function () {
            const user = await createUser();
            const pet = await createPet({ adopted: true });

            const response = await requester.post(`/api/adoptions/${user._id}/${pet._id}`);

            expect(response.statusCode).to.equal(400);
            expect(response.body.error).to.equal('Pet is already adopted');
        });

        it('debe responder 400 cuando uid o pid tienen formato inválido', async function () {
            const response = await requester.post('/api/adoptions/uid-invalido/pid-invalido');

            expect(response.statusCode).to.equal(400);
            expect(response.body.error).to.equal('Invalid user or pet id');
        });
    });
});
