const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

module.exports = async function contactHandler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'Method not allowed.' });
    }

    const contentType = (req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
    if (contentType !== 'application/json') {
        return res.status(415).json({ error: 'Content-Type must be application/json.' });
    }

    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return res.status(400).json({ error: 'A valid JSON object is required.' });
    }

    if (typeof body.website === 'string' && body.website.trim()) {
        return res.status(400).json({ error: 'Invalid form submission.' });
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || name.length > 100 || !email || email.length > 254 || !emailPattern.test(email)
        || !message || message.length > 5000) {
        return res.status(400).json({ error: 'Please provide a valid name, email, and message.' });
    }

    const missingConfiguration = ['RESEND_API_KEY', 'RESEND_FROM_EMAIL', 'CONTACT_EMAIL']
        .filter((key) => !process.env[key]);
    if (missingConfiguration.length) {
        console.error('Contact endpoint is missing environment configuration:', missingConfiguration.join(', '));
        return res.status(500).json({ error: 'The contact service is not configured.' });
    }

    let resendResponse;
    try {
        resendResponse = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                from: process.env.RESEND_FROM_EMAIL,
                to: [process.env.CONTACT_EMAIL],
                reply_to: email,
                subject: `Portfolio contact from ${name.replace(/[\r\n]/g, ' ')}`,
                text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
            })
        });
    } catch (error) {
        console.error('Contact email delivery request failed.', error);
        return res.status(502).json({ error: 'The message could not be delivered.' });
    }

    if (!resendResponse.ok) {
        console.error('Resend email API request failed with status:', resendResponse.status);
        return res.status(502).json({ error: 'The message could not be delivered.' });
    }

    return res.status(200).json({ message: 'Message sent.' });
};
