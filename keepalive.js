const url = 'https://sfcfamilyrestaurant.loca.lt';

console.log(`Starting keepalive for ${url}...`);

setInterval(async () => {
    try {
        const response = await fetch(url, { headers: { 'Bypass-Tunnel-Reminder': 'true' } });
        console.log(`[${new Date().toISOString()}] Keepalive ping successful. Status: ${response.status}`);
    } catch (error) {
        console.error(`[${new Date().toISOString()}] Keepalive ping failed: ${error.message}`);
    }
}, 15000); // Ping every 15 seconds
