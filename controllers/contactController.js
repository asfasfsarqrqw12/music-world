
const fs = require('fs');
const path = require('path');

const messagesFile = path.join(__dirname, '../data/messages.json');

exports.submitContact = (req, res) => {
    const { name, email, message } = req.body ?? {};

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
        return res.status(400).send('All fields are required.');
    }

    const messages = JSON.parse(fs.readFileSync(messagesFile, 'utf8'));

    messages.push({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        date: new Date().toISOString()
    });

    fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));

    res.send(`
        <h1>Message sent successfully!</h1>
        <p>Thank you, ${escapeHTML(name.trim())}!</p>
        <a href="/contact">Back to Contact</a>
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
