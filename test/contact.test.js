const assert = require('node:assert/strict');
const { afterEach, test } = require('node:test');
const contactHandler = require('../api/contact');

const originalFetch = global.fetch;
const originalEnvironment = { ...process.env };
const requiredEnvironment = ['RESEND_API_KEY', 'RESEND_FROM_EMAIL', 'CONTACT_EMAIL'];

afterEach(() => {
    global.fetch = originalFetch;
    for (const key of requiredEnvironment) {
        if (originalEnvironment[key] === undefined) {
            delete process.env[key];
        } else {
            process.env[key] = originalEnvironment[key];
        }
    }
});

function createResponse() {
    return {
        headers: {},
        statusCode: 200,
        body: null,
        setHeader(name, value) {
            this.headers[name] = value;
        },
        status(code) {
            this.statusCode = code;
            return this;
        },
        json(body) {
            this.body = body;
            return this;
        }
    };
}

async function submit(body, method = 'POST') {
    const response = createResponse();
    await contactHandler({
        method,
        headers: { 'content-type': 'application/json' },
        body
    }, response);
    return response;
}

function configureEmail() {
    process.env.RESEND_API_KEY = 'test-key';
    process.env.RESEND_FROM_EMAIL = 'Portfolio <verified@example.com>';
    process.env.CONTACT_EMAIL = 'owner@example.com';
}

test('rejects non-POST requests and invalid or honeypot submissions', async () => {
    const methodResponse = await submit({}, 'GET');
    assert.equal(methodResponse.statusCode, 405);
    assert.equal(methodResponse.headers.Allow, 'POST');

    const invalidEmail = await submit({
        name: 'Visitor',
        email: 'not-an-email',
        message: 'Hello'
    });
    assert.equal(invalidEmail.statusCode, 400);

    const honeypot = await submit({
        name: 'Bot',
        email: 'bot@example.com',
        message: 'Hello',
        website: 'filled'
    });
    assert.equal(honeypot.statusCode, 400);
});

test('sends valid messages to the configured inbox and sets reply-to', async () => {
    configureEmail();
    let request;
    global.fetch = async (url, options) => {
        request = { url, options };
        return { ok: true, status: 200 };
    };

    const response = await submit({
        name: 'Visitor',
        email: 'visitor@example.com',
        message: 'I would like to connect.'
    });

    assert.equal(response.statusCode, 200);
    assert.equal(request.url, 'https://api.resend.com/emails');
    const payload = JSON.parse(request.options.body);
    assert.deepEqual(payload.to, ['owner@example.com']);
    assert.equal(payload.reply_to, 'visitor@example.com');
    assert.match(payload.text, /I would like to connect\./);
});

test('reports provider delivery failures instead of claiming success', async () => {
    configureEmail();
    global.fetch = async () => ({ ok: false, status: 422 });
    const originalConsoleError = console.error;
    console.error = () => {};

    try {
        const response = await submit({
            name: 'Visitor',
            email: 'visitor@example.com',
            message: 'Hello'
        });
        assert.equal(response.statusCode, 502);
    } finally {
        console.error = originalConsoleError;
    }
});
