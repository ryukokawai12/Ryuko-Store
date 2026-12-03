module.exports = async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    const { endpoint, ...params } = req.query;

    if (!endpoint) {
        return res.status(400).json({ error: 'Missing endpoint parameter' });
    }

    const allowedEndpoints = [
        'users/usernames/users',
        'users/avatar-headshot',
        'users/avatar'
    ];

    const isAllowed = allowedEndpoints.some(e => endpoint.startsWith(e));
    if (!isAllowed) {
        return res.status(403).json({ error: 'Endpoint not allowed' });
    }

    const baseUrl = 'https://users.roblox.com/v1';
    const targetUrl = `${baseUrl}/${endpoint}`;

    try {
        const fetchOptions = {
            method: req.method,
            headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'RYUKO-Store/1.0'
            }
        };

        if (req.method === 'POST' && req.body) {
            fetchOptions.body = JSON.stringify(req.body);
        }

        const response = await fetch(targetUrl, fetchOptions);
        const data = await response.json();

        res.status(response.status).json(data);
    } catch (error) {
        console.error('Roblox proxy error:', error);
        res.status(500).json({ error: 'Proxy error', message: error.message });
    }
};