const BASE_URL = 'http://147.93.72.212:5001';

const headers = {
    'User-Agent': 'curl/7.68.0',
    'Content-Type': 'application/json'
};

const challenge1 = async () => {
    const response = await fetch(`${BASE_URL}/classwork1`, {
        method: 'GET',
        headers: { ...headers, 'Accept': 'application/json', 'X-API-Version': 'v1' }
    });
    const data = await response.json();
    console.log(`Classwork 1: ${data.flag}`);
};

const challenge2 = async () => {
    const response = await fetch(`${BASE_URL}/classwork2`, {
        method: 'POST',
        headers: { ...headers, 'X-API-Key': 'ctf-api-key-2024' },
        body: JSON.stringify({ action: 'authenticate' })
    });
    const data = await response.json();
    console.log(`Classwork 2: ${data.flag}`);
};

const challenge3 = async () => {
    const response = await fetch(`${BASE_URL}/classwork3?name=daniel`, {
        method: 'POST',
        headers: { ...headers, 'Accept': 'application/json', 'X-Challenge-Token': 'ctf-challenge-2024' },
        body: JSON.stringify({ code: 'ladiesfirst' })
    });
    const data = await response.json();
    console.log(`Classwork 3: ${data.flag}`);
};

const challenge4 = async () => {
    const response = await fetch(`${BASE_URL}/classwork4`, {
        method: 'OPTIONS',
        headers: { ...headers, 'Accept': 'application/json', 'X-Options-Token': 'cors-preflight-2024', 'Origin': 'http://localhost:3000', 'Access-Control-Request-Method': 'POST' }
    });
    const data = await response.json();
    console.log(`Classwork 4: ${data.flag}`);
};

const challenge5 = async () => {
    // Use child_process to execute curl which handles cookies properly
    const { execSync } = require('child_process');
    const loginCmd = `curl -s -c /tmp/c5.txt -X POST -H "Content-Type: application/json" -H "User-Agent: curl/7.68.0" -d '{"username":"admin","password":"pass123"}' ${BASE_URL}/login`;
    const loginResult = execSync(loginCmd).toString();
    const token = JSON.parse(loginResult).token;

    for (const method of ['PUT', 'PATCH', 'DELETE']) {
        const cmd = `curl -s -b /tmp/c5.txt -X ${method} -H "User-Agent: curl/7.68.0" -H "Content-Type: application/json" -H "X-Custom-Header: secretvalue" -H "Authorization: Bearer ${token}" ${BASE_URL}/classwork5`;
        const result = execSync(cmd).toString();
        const data = JSON.parse(result);
        if (data.flag) {
            console.log(`Classwork 5: ${data.flag}`);
            return;
        }
    }
};

const challenge6 = async () => {
    const { execSync } = require('child_process');
    const loginCmd = `curl -s -c /tmp/c6.txt -X POST -H "Content-Type: application/json" -H "User-Agent: curl/7.68.0" -d '{"username":"admin","password":"pass123"}' ${BASE_URL}/login`;
    const loginResult = execSync(loginCmd).toString();
    const token = JSON.parse(loginResult).token;

    const cmd = `curl -s -b /tmp/c6.txt -X DELETE -H "User-Agent: curl/7.68.0" -H "Content-Type: application/json" -H "X-Custom-Header: secretvalue" -H "Authorization: Bearer ${token}" -d '{"confirm":true}' ${BASE_URL}/classwork6`;
    const result = execSync(cmd).toString();
    const data = JSON.parse(result);
    console.log(`Classwork 6: ${data.flag}`);
};

const challenge7 = async () => {
    // Classwork 7 doesn't exist, skipping
    console.log('Classwork 7: Not available');
};

const challenge8 = async () => {
    const { execSync } = require('child_process');
    const loginCmd = `curl -s -c /tmp/c8.txt -X POST -H "Content-Type: application/json" -H "User-Agent: curl/7.68.0" -d '{"username":"admin","password":"pass123"}' ${BASE_URL}/login`;
    const loginResult = execSync(loginCmd).toString();
    const token = JSON.parse(loginResult).token;

    const cmd = `curl -s -b /tmp/c8.txt -X DELETE -H "User-Agent: curl/7.68.0" -H "Content-Type: application/json" -H "X-Custom-Header: secretvalue" -H "Authorization: Bearer ${token}" ${BASE_URL}/classwork8`;
    const result = execSync(cmd).toString();
    const data = JSON.parse(result);
    console.log(`Classwork 8: ${data.flag}`);
};

const challenge9 = async () => {
    const response = await fetch(`${BASE_URL}/classwork9`, {
        method: 'GET',
        headers
    });
    const data = await response.json();
    console.log(`Classwork 9: ${data.flag}`);
};

const challenge10 = async () => {
    const response = await fetch(`${BASE_URL}/classwork10`, {
        method: 'POST',
        headers: { ...headers, 'X-First': 'alpha', 'X-Second': 'beta', 'X-Third': 'gamma' },
        body: JSON.stringify({ master: true })
    });
    const data = await response.json();
    console.log(`Classwork 10: ${data.flag}`);
};

const solveAll = async () => {
    console.log('🚀 CTF Flag Hunter\n');

    const challenges = [challenge1, challenge2, challenge3, challenge4, challenge5, challenge6, challenge7, challenge8, challenge9, challenge10];

    let solved = 0;
    for (const challenge of challenges) {
        try {
            await challenge();
            solved++;
        } catch (error) {
            console.log(`Failed: ${error.message}`);
        }
    }

    console.log(`\n✅ Solved: ${solved}/${challenges.length}`);
};

solveAll();
