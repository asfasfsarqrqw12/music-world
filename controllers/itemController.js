
exports.getItem = (req, res) => {
    const id = req.params.id;

    res.send(`
        <h1>Album ID: ${escapeHTML(id)}</h1>
        <a href="/">Back to Home</a>
    `);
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
