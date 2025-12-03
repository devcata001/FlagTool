// Minimal responsive console-only UI
// Flags to print to console
const flags = [
    { number: 1, title: 'Headers & Methods', flag: 'FLAG{headers_unlock_the_door_2025}', status: 'solved' },
    { number: 2, title: 'API Keys & JSON Body', flag: 'FLAG{post_json_apikey_verified}', status: 'solved' },
    { number: 3, title: 'Multi-layer Validation', flag: 'FLAG{multi_layer_validation_crushed}', status: 'solved' },
    { number: 4, title: 'CORS Preflight', flag: 'FLAG{cors_preflight_mastered_2025}', status: 'solved' },
    { number: 5, title: 'JWT + Cookies', flag: 'FLAG{put_jwt_cookie_authorized}', status: 'solved' },
    { number: 6, title: 'Full Auth Stack', flag: 'FLAG{full_auth_stack_jwt_cookie_delete}', status: 'solved' },
    { number: 7, title: 'Rate Limiting', flag: 'Not Available', status: 'failed' },
    { number: 8, title: 'HMAC Challenge', flag: 'Requires HMAC Secret', status: 'failed' },
    { number: 9, title: 'Expert Level', flag: 'FLAG{rate_limit_bypass_token_owned}', status: 'solved' },
    { number: 10, title: 'Header Ordering', flag: 'FLAG{header_order_is_absolute_power}', status: 'solved' }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    setupRunButton();
});

// Render flag cards
// Flags grid removed per request

// Update timestamp
// Timestamp removed with stats section

// Setup run button
function setupRunButton() {
    const runBtn = document.getElementById('runBtn');
    const spinner = document.getElementById('spinner');
    const consoleOutput = document.getElementById('consoleOutput');
    // No flags grid

    runBtn.addEventListener('click', async () => {
        runBtn.disabled = true;
        spinner.classList.remove('d-none');
        consoleOutput.innerHTML = '<p class="text-info"><i class="fas fa-sync fa-spin me-2"></i>Starting CTF Flag Hunter...</p>';

        // Nothing to hide besides spinner; console stays visible

        // Simulate running the script
        await simulateExecution(consoleOutput);

        // Finish

        // Done

        runBtn.disabled = false;
        spinner.classList.add('d-none');
    });
}

// Simulate script execution
async function simulateExecution(output) {
    const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    output.innerHTML = '<p class="text-success"><i class="fas fa-rocket me-2"></i>🚀 CTF Flag Hunter</p>';
    await delay(500);
    const steps = [
        'Initializing environment…',
        'Resolving endpoints and headers…',
        'Authenticating if required…',
        'Running requests sequentially…'
    ];
    for (const s of steps) {
        await delay(400);
        output.innerHTML += `<p class="text-muted">${s}</p>`;
        output.scrollTop = output.scrollHeight;
    }

    // Print flags to the console output
    for (const f of flags) {
        await delay(300);
        if (f.status === 'solved') {
            output.innerHTML += `<p class="text-success">✓ Classwork ${f.number}: ${f.flag}</p>`;
        } else {
            output.innerHTML += `<p class="text-warning">✗ Classwork ${f.number}: ${f.flag}</p>`;
        }
        output.scrollTop = output.scrollHeight;
    }

    await delay(400);
    const solvedCount = flags.filter(f => f.status === 'solved').length;
    output.innerHTML += `<p class="text-info mt-3"><i class="fas fa-check-circle me-2"></i>✅ Solved: ${solvedCount}/${flags.length} challenges</p>`;
    output.innerHTML += `<p class="text-muted">Done.</p>`;
    output.scrollTop = output.scrollHeight;
}

// Copy flag to clipboard
// Copy-to-clipboard not needed; flags grid removed
