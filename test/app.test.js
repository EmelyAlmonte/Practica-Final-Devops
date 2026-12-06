const request = require('supertest');
const app = require('../app');

describe('Aplicacion Hola Mundo', () => {
  it('GET / responde la pagina con Hola Mundo', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('Hola Mundo');
  });

  it('GET /api/info devuelve datos del sistema', async () => {
    const res = await request(app).get('/api/info');
    expect(res.statusCode).toBe(200);
    expect(res.body.mensaje).toBe('Hola Mundo');
    expect(res.body).toHaveProperty('node');
  });

  it('GET /health responde ok', async () => {
    const res = await request(app).get('/health');
    expect(res.body.status).toBe('ok');
  });
});
