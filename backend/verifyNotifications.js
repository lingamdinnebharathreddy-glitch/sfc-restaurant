const { io } = require('socket.io-client');
// Using native fetch

const API_BASE = 'http://localhost:5000/api';
let customerToken = '';
let adminToken = '';
let firstMenuItem = null;
let receivedNotifications = [];

async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runTests() {
  console.log('--- STARTING VERIFICATION SCRIPT ---');
  
  // 1. Authenticate Customer
  console.log('\n[1] Authenticating Customer...');
  const cRes = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'customer@sfc.com', password: 'customer123' })
  });
  const cData = await cRes.json();
  customerToken = cData.token;
  console.log('Customer Auth:', customerToken ? 'SUCCESS' : 'FAILED');

  // 2. Authenticate Admin
  console.log('\n[2] Authenticating Admin...');
  const aRes = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'admin@sfc.com', password: 'admin123' })
  });
  const aData = await aRes.json();
  adminToken = aData.token;
  console.log('Admin Auth:', adminToken ? 'SUCCESS' : 'FAILED');

  // 3. Get Menu Item
  const menuRes = await fetch(`${API_BASE}/menu`);
  const menuData = await menuRes.json();
  firstMenuItem = menuData[0];

  // 4. Connect Socket
  console.log('\n[3] Connecting Socket.io...');
  const socket = io('http://localhost:5000');
  
  socket.on('connect', () => {
    console.log('Socket Connected:', socket.id);
  });

  socket.on('newNotification', (notif) => {
    console.log('>>> [REAL-TIME SOCKET EVENT] Received Notification:', notif);
    receivedNotifications.push(notif);
  });

  await delay(1000); // give socket time to connect

  // 5. Place Multiple Orders
  console.log('\n[4] Placing Multiple Orders...');
  for (let i = 1; i <= 2; i++) {
    const orderPayload = {
      orderItems: [{ menuItem: firstMenuItem._id, name: firstMenuItem.name, qty: 1, price: firstMenuItem.price, imageUrl: firstMenuItem.imageUrl }],
      shippingAddress: { address: '123 Test Street', city: 'Test City', postalCode: '123456' },
      phone: '1112223334', paymentMethod: 'Cash On Delivery',
      itemsPrice: firstMenuItem.price, taxPrice: 0, shippingPrice: 40, totalPrice: firstMenuItem.price + 40
    };
    const orderRes = await fetch(`${API_BASE}/orders`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${customerToken}` },
      body: JSON.stringify(orderPayload)
    });
    console.log(`Order ${i} Placed. HTTP Status:`, orderRes.status);
    await delay(1000); // Wait for socket emit
  }

  // 6. Verify Notifications in DB
  console.log('\n[5] Fetching Notifications via API...');
  const fetchRes = await fetch(`${API_BASE}/notifications`, {
    headers: { 'Authorization': `Bearer ${adminToken}` }
  });
  const notifsFromDB = await fetchRes.json();
  console.log(`Total Notifications in DB: ${notifsFromDB.length}`);
  
  const unreadCount = notifsFromDB.filter(n => !n.isRead).length;
  console.log(`Unread Count: ${unreadCount}`);

  // 7. Mark as Read
  if (notifsFromDB.length > 0) {
    const notifToRead = notifsFromDB[0];
    console.log(`\n[6] Marking Notification ${notifToRead._id} as Read...`);
    const readRes = await fetch(`${API_BASE}/notifications/${notifToRead._id}/read`, {
      method: 'PUT', headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    const readData = await readRes.json();
    console.log('Marked as Read. Response isRead:', readData.isRead);

    // Fetch again
    const finalRes = await fetch(`${API_BASE}/notifications`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    const finalData = await finalRes.json();
    const finalUnread = finalData.filter(n => !n.isRead).length;
    console.log(`Unread Count after update: ${finalUnread}`);
  }

  socket.disconnect();
  console.log('\n--- VERIFICATION SCRIPT COMPLETE ---');
}

runTests();
