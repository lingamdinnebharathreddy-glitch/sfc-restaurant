const fs = require('fs');

const dataFile = 'frontend/src/data/menuData.js';
const routesFile = 'backend/routes/menuRoutes.js';

let content = fs.readFileSync(dataFile, 'utf8');

const strictMapping = {
  // Lolly Pops
  'Two Piece': '1569058251502-39c2c62c2f42',
  'Four Piece': '1569058251502-39c2c62c2f42',
  'Eight Piece': '1569058251502-39c2c62c2f42',
  'Twelve Piece': '1569058251502-39c2c62c2f42',

  // Boneless Strips
  'Four Piece': '1562565652838-8e6f1fbbdfa3', // Need to distinct them by full name if they share names like "Four Piece". 
  // Ah, the keys are exact names in menuData! Wait, "Four Piece" appears in Lolly Pops and Boneless Strips!
};

// We will iterate over the objects and replace the URL directly based on name AND category to avoid collisions.

const fullMapping = {
  'Non-Veg Pizza': {
    'Tandoori Chicken Pizza': '1565299624946-b28f40a0ae38',
    'Kheema Chicken Pizza': '1513104890138-7c749659a591',
    'Hot Dog Pizza': '1593504049898-71bacf85e505'
  },
  'Veg Pizza': {
    'Veg Cheese Pizza': '1574071318508-1cdbab80d002',
    'Veg Special Pizza': '1528137871618-79d2761e3fd5',
    'Mushroom Pizza': '1513104890138-7c749659a591',
    'Paneer Pizza': '1604382354936-07c5d9983bd3',
    'Sweet Corn Pizza': '1576458088443-04a19bb13da6'
  },
  'Mocktails': {
    'Blue Curacao': '1628189679199-52d3a39e7631',
    'Green Apple': '1513558161293-cdaf765ed2fd',
    'Mint Mojito': '1556881286-fc6915169721',
    'Water Melon': '1587888637140-849b25edbc86',
    'Strawberry': '1583337130417-3346a1be7dee'
  },
  'Milk Shakes': {
    'Vennila Milk Shake': '1553177595-4de2bb0842b9',
    'Kit kat Shake': '1572490122747-3968b75cc699',
    'Oreo': '1588724558450-492e8a1bc13e',
    'Strawberry': '1553177595-4de2bb0842b9', // Can use same as vanilla for strawberry shake or find unique
    'Butterscotch': '1572490122747-3968b75cc699',
    'Black Currant': '1553177595-4de2bb0842b9',
    'Chocolate': '1572490122747-3968b75cc699',
    'Mango': '1546889895-4122d1dd2cf9'
  },
  'Nuggets': {
    'Cheese Corn Nuggets': '1562967914-608f82629710',
    'Chicken Nuggets': '1541592106381-b31e9677c0e5',
    'Veg Nuggets': '1585238332058-478aad8fc515',
    'Veg Popcorn': '1541592106381-b31e9677c0e5',
    'Veg Strips': '1562565652838-8e6f1fbbdfa3'
  },
  'French Fries': {
    'Salt French Fries': '1576107232684-1279f390859f',
    'Peri Peri French Fries': '1630469032509-67d719541a54',
    'Cheese French Fries': '1623238714002-c90a169b9f71'
  },
  'Non-Veg Burger': {
    'Chicken Patty Burger': '1568901346375-23c9450c58cd',
    'Crispy Chicken Burger': '1610440042820-e246c0b246b9',
    'Chicken Cheese Burger': '1553979459-d2229ba7433b',
    'Tandoori Chicken Burger': '1586816001966-79b736744398',
    'Double Chicken Burger': '1594212206065-24e548238612',
    'Double Cheese Chicken Burger': '1615461937516-7fb2a912bb64'
  },
  'Veg Burger': {
    'Veg Burger': '1550547660-d9450f859349',
    'Paneer Burger': '1586190848859-99dac5e82502',
    'Veg Cheese Burger': '1520072959219-db22dc7f4ea3',
    'Paneer Cheese Burger': '1550547660-d9450f859349'
  },
  'Sandwich': {
    'Veg Sandwich': '1528735602780-2552fd46c7af',
    'Veg Cheese Sandwich': '1528735602780-2552fd46c7af',
    'Paneer Sandwich': '1619860860774-1e2df8b1bd21',
    'Paneer Cheese Sandwich': '1619860860774-1e2df8b1bd21',
    'Chicken Sandwich': '1528735602780-2552fd46c7af',
    'Tandoori Chicken Sandwich': '1619860860774-1e2df8b1bd21',
    'Chicken Cheese Sandwich': '1528735602780-2552fd46c7af'
  },
  'Momos': {
    'Veg Momos': '1626776876729-bab4369a5a5a',
    'Tandoori Veg Momos': '1626776876729-bab4369a5a5a',
    'Chicken Momos': '1496116218417-1a781b1c416c',
    'Tandoori Chicken Momos': '1496116218417-1a781b1c416c',
    'Paneer Momos': '1626776876729-bab4369a5a5a'
  },
  'Quick Bites': {
    'Cheese Chicken Balls': '1541592106381-b31e9677c0e5',
    'Veg Cheese Balls': '1585238332058-478aad8fc515',
    'Fish Finger': '1595603816155-bb7429188f61', // Need distinct
    'Paneer Popcorn': '1541592106381-b31e9677c0e5'
  },
  'Wraps': {
    'Veg Wrap': '1626700051175-6818013e1d4f',
    'Veg Cheese Wrap': '1626700051175-6818013e1d4f',
    'Paneer Wrap': '1626700051175-6818013e1d4f',
    'Paneer Cheese Wrap': '1626700051175-6818013e1d4f',
    'Chicken Wrap': '1628840042765-3866da070ec3',
    'Tandoori Chicken Wrap': '1628840042765-3866da070ec3',
    'Chicken Cheese Wrap': '1628840042765-3866da070ec3'
  },
  'Spring Rolls': {
    'Veg Roll': '1544025162-d76694265947',
    'Paneer Roll': '1544025162-d76694265947',
    'Chicken Roll': '1558961363-d1d6cb25ff44'
  },
  'Crispy Fried Chicken': {
    'Single Piece': '1626082927389-6cd097cdc6ec',
    'Two Piece': '1626082927389-6cd097cdc6ec',
    'Four Piece': '1626082927389-6cd097cdc6ec',
    'Eight Piece': '1626082927389-6cd097cdc6ec',
    'Ten piece': '1626082927389-6cd097cdc6ec'
  },
  'Hot Wings': {
    'Three Piece': '1524114664604-cd8133cd67ad',
    'Five piece': '1524114664604-cd8133cd67ad',
    'Seven Piece': '1524114664604-cd8133cd67ad',
    'Ten Piece': '1524114664604-cd8133cd67ad'
  },
  'Lolly Pops': {
    'Two Piece': '1569058251502-39c2c62c2f42', // Distinct
    'Four Piece': '1569058251502-39c2c62c2f42',
    'Eight Piece': '1569058251502-39c2c62c2f42',
    'Twelve Piece': '1569058251502-39c2c62c2f42'
  },
  'Boneless Strips': {
    'Four Piece': '1562565652838-8e6f1fbbdfa3', // Distinct
    'Six Piece': '1562565652838-8e6f1fbbdfa3'
  },
  'Boneless Popcorn': {
    'Medium': '1541592106381-b31e9677c0e5',
    'Large': '1541592106381-b31e9677c0e5'
  },
  'Combo Deals': {
    'Best of SFC': '1555939594-58d7cb561ad1',
    'Burger Combo': '1568901346375-23c9450c58cd',
    '1 Couple Combo': '1555939594-58d7cb561ad1',
    '2 Couple Combo': '1555939594-58d7cb561ad1',
    'Mega SFC': '1555939594-58d7cb561ad1',
    'Mini SFC Combo': '1555939594-58d7cb561ad1',
    'Pizza Combo': '1513104890138-7c749659a591'
  }
};

const processContent = (text) => {
  return text.replace(/{ name: '([^']+)', price: [^,]+, category: '([^']+)', description: '[^']+', imageUrl: '[^']+' }/g, (match, name, category) => {
    
    let newUrl = '1504674900247-0877df9cc836'; // Default
    
    const catMap = fullMapping[category];
    if (catMap) {
      // Find the best matching key in catMap
      for (const key of Object.keys(catMap)) {
        if (name.includes(key)) {
          newUrl = catMap[key];
          break;
        }
      }
    }
    
    return match.replace(/imageUrl: '[^']+'/, `imageUrl: 'https://images.unsplash.com/photo-${newUrl}?w=600&h=400&fit=crop'`);
  });
}

fs.writeFileSync(dataFile, processContent(content));

let routesContent = fs.readFileSync(routesFile, 'utf8');
fs.writeFileSync(routesFile, processContent(routesContent));

console.log('Images successfully updated mapped');
