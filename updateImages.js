const fs = require('fs');

const dataFile = 'frontend/src/data/menuData.js';
const routesFile = 'backend/routes/menuRoutes.js';

let content = fs.readFileSync(dataFile, 'utf8');

const mapping = {
  'Tandoori Chicken Pizza': '1513104890138-7c749659a591',
  'Kheema Chicken Pizza': '1565299624946-b28f40a0ae38',
  'Hot Dog Pizza': '1593504049898-71bacf85e505',
  
  'Veg Cheese Pizza': '1574071318508-1cdbab80d002',
  'Veg Special Pizza': '1528137871618-79d2761e3fd5',
  'Mushroom Pizza': '1513104890138-7c749659a591',
  'Paneer Pizza': '1604382354936-07c5d9983bd3',
  'Sweet Corn Pizza': '1576458088443-04a19bb13da6',
  
  'Blue Curacao': '1628189679199-52d3a39e7631',
  'Green Apple': '1513558161293-cdaf765ed2fd',
  'Mint Mojito': '1556881286-fc6915169721',
  'Water Melon': '1587888637140-849b25edbc86',
  'Strawberry Mocktail': '1513558161293-cdaf765ed2fd',
  
  'Vennila Milk Shake': '1553177595-4de2bb0842b9',
  'Kit kat Shake': '1572490122747-3968b75cc699',
  'Oreo': '1588724558450-492e8a1bc13e',
  'Strawberry Milk Shake': '1553177595-4de2bb0842b9', 
  'Butterscotch': '1572490122747-3968b75cc699',
  'Black Currant': '1553177595-4de2bb0842b9',
  'Chocolate': '1572490122747-3968b75cc699',
  'Mango': '1546889895-4122d1dd2cf9',
  
  'Cheese Corn Nuggets': '1562967914-608f82629710',
  'Chicken Nuggets': '1541592106381-b31e9677c0e5',
  'Veg Nuggets': '1585238332058-478aad8fc515',
  'Veg Popcorn': '1541592106381-b31e9677c0e5',
  'Veg Strips': '1541592106381-b31e9677c0e5',
  
  'Salt French Fries': '1576107232684-1279f390859f',
  'Peri Peri French Fries': '1630469032509-67d719541a54',
  'Cheese French Fries': '1623238714002-c90a169b9f71',
  
  'Chicken Patty Burger': '1568901346375-23c9450c58cd',
  'Crispy Chicken Burger': '1610440042820-e246c0b246b9',
  'Chicken Cheese Burger': '1553979459-d2229ba7433b',
  'Tandoori Chicken Burger': '1586816001966-79b736744398',
  'Double Chicken Burger': '1594212206065-24e548238612',
  'Double Cheese Chicken Burger': '1615461937516-7fb2a912bb64',
  
  'Veg Burger': '1550547660-d9450f859349',
  'Paneer Burger': '1586190848859-99dac5e82502',
  'Veg Cheese Burger': '1520072959219-db22dc7f4ea3',
  'Paneer Cheese Burger': '1550547660-d9450f859349',
  
  'Veg Sandwich': '1528735602780-2552fd46c7af',
  'Chicken Sandwich': '1619860860774-1e2df8b1bd21',
  'Paneer Sandwich': '1550547660-d9450f859349',
  
  'Veg Momos': '1626776876729-bab4369a5a5a',
  'Chicken Momos': '1496116218417-1a781b1c416c',
  'Tandoori Veg Momos': '1626776876729-bab4369a5a5a',
  'Tandoori Chicken Momos': '1496116218417-1a781b1c416c',
  'Paneer Momos': '1626776876729-bab4369a5a5a',
  
  'Cheese Chicken Balls': '1541592106381-b31e9677c0e5',
  'Veg Cheese Balls': '1541592106381-b31e9677c0e5',
  'Fish Finger': '1541592106381-b31e9677c0e5',
  'Paneer Popcorn': '1541592106381-b31e9677c0e5',
  
  'Veg Wrap': '1626700051175-6818013e1d4f',
  'Chicken Wrap': '1628840042765-3866da070ec3',
  'Veg Cheese Wrap': '1626700051175-6818013e1d4f',
  'Paneer Wrap': '1626700051175-6818013e1d4f',
  'Paneer Cheese Wrap': '1626700051175-6818013e1d4f',
  'Tandoori Chicken Wrap': '1628840042765-3866da070ec3',
  'Chicken Cheese Wrap': '1628840042765-3866da070ec3',
  
  'Veg Roll': '1544025162-d76694265947',
  'Paneer Roll': '1544025162-d76694265947',
  'Chicken Roll': '1558961363-d1d6cb25ff44',
  
  'Single Piece': '1626082927389-6cd097cdc6ec',
  'Two Piece': '1626082927389-6cd097cdc6ec',
  'Four Piece': '1626082927389-6cd097cdc6ec',
  'Eight Piece': '1626082927389-6cd097cdc6ec',
  'Ten piece': '1626082927389-6cd097cdc6ec',
  
  'Three Piece': '1524114664604-cd8133cd67ad',
  'Five piece': '1524114664604-cd8133cd67ad',
  'Seven Piece': '1524114664604-cd8133cd67ad',
  'Ten Piece': '1524114664604-cd8133cd67ad',
  
  'Two Piece': '1562967914-608f82629710',
  'Four Piece': '1562967914-608f82629710',
  'Eight Piece': '1562967914-608f82629710',
  'Twelve Piece': '1562967914-608f82629710',
  
  'Six Piece': '1541592106381-b31e9677c0e5',
  
  'Medium': '1541592106381-b31e9677c0e5',
  'Large': '1541592106381-b31e9677c0e5',
  
  'Best of SFC': '1555939594-58d7cb561ad1',
  'Burger Combo': '1568901346375-23c9450c58cd',
  '1 Couple Combo': '1555939594-58d7cb561ad1',
  '2 Couple Combo': '1555939594-58d7cb561ad1',
  'Mega SFC': '1555939594-58d7cb561ad1',
  'Mini SFC Combo': '1555939594-58d7cb561ad1',
  'Pizza Combo': '1513104890138-7c749659a591'
};

const getUrl = (name) => {
  for (const [key, val] of Object.entries(mapping)) {
    if (name === key || name.startsWith(key)) {
      return `https://images.unsplash.com/photo-${val}?w=600&h=400&fit=crop`;
    }
  }
  
  if (name.includes('Chicken') && name.includes('Pizza')) return 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop';
  if (name.includes('Veg') && name.includes('Pizza')) return 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=400&fit=crop';
  if (name.includes('Mushroom') || name.includes('Pizza')) return 'https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?w=600&h=400&fit=crop';
  if (name.includes('Burger')) return 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop';
  if (name.includes('Sandwich')) return 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&h=400&fit=crop';
  if (name.includes('Popcorn')) return 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=600&h=400&fit=crop';
  if (name.includes('Wrap')) return 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=400&fit=crop';
  if (name.includes('Roll')) return 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop';
  
  return 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop';
}

const processContent = (text) => {
  return text.replace(/{ name: '([^']+)', price: [^,]+, category: '([^']+)', description: '[^']+', imageUrl: '[^']+' }/g, (match, name, category) => {
    let searchName = name;
    if (name === 'Strawberry' && category === 'Milk Shakes') searchName = 'Strawberry Milk Shake';
    if (name === 'Strawberry' && category === 'Mocktails') searchName = 'Strawberry Mocktail';
    
    const newUrl = getUrl(searchName);
    return match.replace(/imageUrl: '[^']+'/, `imageUrl: '${newUrl}'`);
  });
}

fs.writeFileSync(dataFile, processContent(content));

let routesContent = fs.readFileSync(routesFile, 'utf8');
fs.writeFileSync(routesFile, processContent(routesContent));

console.log('Images successfully updated mapped');
