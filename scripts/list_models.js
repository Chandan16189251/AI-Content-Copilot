const fs = require('fs');

async function listModels() {
    const key = "AIzaSyDZTU8Gt_PcI0Dxkp6D8YtHksKkuVa1754";
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        fs.writeFileSync('available_models.json', JSON.stringify(data, null, 2));
    } catch (err) {
        fs.writeFileSync('available_models.json', "ERROR: " + err.message);
    }
}
listModels();
