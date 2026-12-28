const postJson = async (url, body, headers = {}) => {
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            ...headers,
        },
        body: JSON.stringify(body),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        const message =
            data.error?.message ||
            data.message ||
            `AI provider request failed with status ${response.status}`;

        throw new Error(message);
    }

    return data;
};

module.exports = { postJson };