import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ transform: true }));
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  describe('/admin/users (POST)', () => {
    const validUser = {
      name: 'Test User',
      email: 'test@aiub.edu',
      password: 'Secret1',
      gender: 'male',
      phone: '01712345678',
      role: 'student',
    };

    it('creates a Category 2 user with valid data', () => {
      return request(app.getHttpServer())
        .post('/admin/users')
        .send(validUser)
        .expect(201)
        .expect((response) => {
          const body = response.body as Record<string, unknown>;
          expect(body).toMatchObject(validUser);
          expect(body.status).toBe('pending');
        });
    });

    it.each([
      ['a non-aiub email', { email: 'test@gmail.com' }],
      ['a password shorter than 6 characters', { password: 'Abc1' }],
      ['a password without an uppercase character', { password: 'secret1' }],
      ['an unsupported gender', { gender: 'other' }],
      ['a phone containing non-numeric characters', { phone: '01712-345678' }],
    ])('rejects %s', (_description, changes) => {
      return request(app.getHttpServer())
        .post('/admin/users')
        .send({ ...validUser, ...changes })
        .expect(400);
    });

    it('rejects a request when email is missing', () => {
      const userWithoutEmail: Partial<typeof validUser> = { ...validUser };
      delete userWithoutEmail.email;

      return request(app.getHttpServer())
        .post('/admin/users')
        .send(userWithoutEmail)
        .expect(400);
    });
  });

  afterEach(async () => {
    await app.close();
  });
});
