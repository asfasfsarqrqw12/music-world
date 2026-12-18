
exports.search = (req, res) => {
    const query = req.query.q;

    if (typeof query !== 'string' || !query.trim()) {
        return res.status(400).send('Search query is required.');
    }

    res.send(`<h1>Search results for: ${escapeHTML(query.trim())}</h1>
    <a href="/">Back to Home</a>`);
};

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[char]);
}
