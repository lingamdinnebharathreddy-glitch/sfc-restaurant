const express = require('express');
const Menu = require('../models/MenuItem.js');


const router = express.Router();

// Seed data
const menuItems = [
  // Non-Veg Pizza
  { name: 'Tandoori Chicken Pizza (Mid)', price: 189, category: 'Non-Veg Pizza', description: 'Mid size', imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Tandoori Chicken Pizza (Large)', price: 239, category: 'Non-Veg Pizza', description: 'Large size', imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Kheema Chicken Pizza (Mid)', price: 189, category: 'Non-Veg Pizza', description: 'Mid size', imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Kheema Chicken Pizza (Large)', price: 239, category: 'Non-Veg Pizza', description: 'Large size', imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Hot Dog Pizza (Mid)', price: 189, category: 'Non-Veg Pizza', description: 'Mid size', imageUrl: 'https://images.unsplash.com/photo-1593504049898-71bacf85e505?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Hot Dog Pizza (Large)', price: 239, category: 'Non-Veg Pizza', description: 'Large size', imageUrl: 'https://images.unsplash.com/photo-1593504049898-71bacf85e505?w=600&h=400&fit=crop', countInStock: 50 },

  // Veg Pizza
  { name: 'Veg Cheese Pizza (Mid)', price: 149, category: 'Veg Pizza', description: 'Mid size', imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Veg Cheese Pizza (Large)', price: 189, category: 'Veg Pizza', description: 'Large size', imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Veg Special Pizza (Mid)', price: 189, category: 'Veg Pizza', description: 'Mid size', imageUrl: 'https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Veg Special Pizza (Large)', price: 239, category: 'Veg Pizza', description: 'Large size', imageUrl: 'https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Mushroom Pizza (Mid)', price: 169, category: 'Veg Pizza', description: 'Mid size', imageUrl: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Mushroom Pizza (Large)', price: 209, category: 'Veg Pizza', description: 'Large size', imageUrl: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Paneer Pizza (Mid)', price: 179, category: 'Veg Pizza', description: 'Mid size', imageUrl: 'https://images.unsplash.com/photo-1585238332058-478aad8fc515?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Paneer Pizza (Large)', price: 219, category: 'Veg Pizza', description: 'Large size', imageUrl: 'https://images.unsplash.com/photo-1585238332058-478aad8fc515?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Sweet Corn Pizza (Mid)', price: 169, category: 'Veg Pizza', description: 'Mid size', imageUrl: 'https://images.unsplash.com/photo-1576458088443-04a19bb13da6?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Sweet Corn Pizza (Large)', price: 209, category: 'Veg Pizza', description: 'Large size', imageUrl: 'https://images.unsplash.com/photo-1576458088443-04a19bb13da6?w=600&h=400&fit=crop', countInStock: 50 },

  // Mocktails
  { name: 'Blue Curacao', price: 69, category: 'Mocktails', description: 'Refreshing blue drink', imageUrl: 'https://images.unsplash.com/photo-1628189679199-52d3a39e7631?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Green Apple', price: 69, category: 'Mocktails', description: 'Crisp apple flavor', imageUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Mint Mojito', price: 69, category: 'Mocktails', description: 'Classic minty freshness', imageUrl: 'https://images.unsplash.com/photo-1556881286-fc6915169721?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Water Melon', price: 69, category: 'Mocktails', description: 'Sweet summer drink', imageUrl: 'https://images.unsplash.com/photo-1587888637140-849b25edbc86?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Strawberry', price: 69, category: 'Mocktails', description: 'Fruity strawberry blast', imageUrl: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=600&h=400&fit=crop', countInStock: 50 },

  // Milk Shakes
  { name: 'Vennila Milk Shake', price: 89, category: 'Milk Shakes', description: 'Classic vanilla', imageUrl: 'https://images.unsplash.com/photo-1553177595-4de2bb0842b9?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Kit kat Shake', price: 99, category: 'Milk Shakes', description: 'Chocolatey kitkat', imageUrl: 'https://images.unsplash.com/photo-1551782450-17144efb9c50?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Oreo', price: 99, category: 'Milk Shakes', description: 'Cookies and cream', imageUrl: 'https://images.unsplash.com/photo-1588724558450-492e8a1bc13e?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Strawberry', price: 89, category: 'Milk Shakes', description: 'Sweet strawberry', imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Butterscotch', price: 89, category: 'Milk Shakes', description: 'Rich butterscotch', imageUrl: 'https://images.unsplash.com/photo-1626074964491-08145c26bbec?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Black Currant', price: 99, category: 'Milk Shakes', description: 'Fruity and creamy', imageUrl: 'https://images.unsplash.com/photo-1579954115545-a9539d05a2d0?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Chocolate', price: 99, category: 'Milk Shakes', description: 'Rich dark chocolate', imageUrl: 'https://images.unsplash.com/photo-1514995669114-60817950d881?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Mango', price: 99, category: 'Milk Shakes', description: 'Tropical mango', imageUrl: 'https://images.unsplash.com/photo-1546889895-4122d1dd2cf9?w=600&h=400&fit=crop', countInStock: 50 },

  // Nuggets
  { name: 'Cheese Corn Nuggets', price: 69, category: 'Nuggets', description: 'Crispy and cheesy', imageUrl: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Chicken Nuggets', price: 79, category: 'Nuggets', description: 'Classic chicken nuggets', imageUrl: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Veg Nuggets', price: 69, category: 'Nuggets', description: 'Mixed veg nuggets', imageUrl: 'https://images.unsplash.com/photo-1515516969-d4008cc6241a?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Veg Popcorn', price: 79, category: 'Nuggets', description: 'Bite sized joy', imageUrl: 'https://images.unsplash.com/photo-1596649299486-3cdeaafdce4a?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Veg Strips', price: 79, category: 'Nuggets', description: 'Crispy veg strips', imageUrl: 'https://images.unsplash.com/photo-1562565652838-8e6f1fbbdfa3?w=600&h=400&fit=crop', countInStock: 50 },

  // French Fries
  { name: 'Salt French Fries', price: 69, category: 'French Fries', description: 'Classic salted', imageUrl: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Peri Peri French Fries', price: 79, category: 'French Fries', description: 'Spicy peri peri', imageUrl: 'https://images.unsplash.com/photo-1630469032509-67d719541a54?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Cheese French Fries', price: 99, category: 'French Fries', description: 'Loaded with cheese', imageUrl: 'https://images.unsplash.com/photo-1623238714002-c90a169b9f71?w=600&h=400&fit=crop', countInStock: 50 },

  // Non-Veg Burger
  { name: 'Chicken Patty Burger', price: 89, category: 'Non-Veg Burger', description: 'Simple & tasty', imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Crispy Chicken Burger', price: 119, category: 'Non-Veg Burger', description: 'Extra crispy', imageUrl: 'https://images.unsplash.com/photo-1610440042820-e246c0b246b9?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Chicken Cheese Burger', price: 129, category: 'Non-Veg Burger', description: 'With melted cheese', imageUrl: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Tandoori Chicken Burger', price: 129, category: 'Non-Veg Burger', description: 'Tandoori flavor', imageUrl: 'https://images.unsplash.com/photo-1586816001966-79b736744398?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Double Chicken Burger', price: 159, category: 'Non-Veg Burger', description: 'Double patties', imageUrl: 'https://images.unsplash.com/photo-1594212206065-24e548238612?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Double Cheese Chicken Burger', price: 169, category: 'Non-Veg Burger', description: 'Double patties & cheese', imageUrl: 'https://images.unsplash.com/photo-1615461937516-7fb2a912bb64?w=600&h=400&fit=crop', countInStock: 50 },

  // Veg Burger
  { name: 'Veg Burger', price: 69, category: 'Veg Burger', description: 'Classic veg', imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Paneer Burger', price: 99, category: 'Veg Burger', description: 'Fresh paneer patty', imageUrl: 'https://images.unsplash.com/photo-1586190848859-99dac5e82502?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Veg Cheese Burger', price: 89, category: 'Veg Burger', description: 'Veg with cheese', imageUrl: 'https://images.unsplash.com/photo-1520072959219-db22dc7f4ea3?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Paneer Cheese Burger', price: 109, category: 'Veg Burger', description: 'Paneer and cheese', imageUrl: 'https://images.unsplash.com/photo-1594212206065-24e548238612?w=600&h=400&fit=crop', countInStock: 50 },

  // Sandwich
  { name: 'Veg Sandwich', price: 69, category: 'Sandwich', description: 'Fresh veggies', imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Veg Cheese Sandwich', price: 89, category: 'Sandwich', description: 'Veggies and cheese', imageUrl: 'https://images.unsplash.com/photo-1553909489-ce23e1628d09?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Paneer Sandwich', price: 99, category: 'Sandwich', description: 'Spiced paneer', imageUrl: 'https://images.unsplash.com/photo-1628840042765-3866da070ec3?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Paneer Cheese Sandwich', price: 109, category: 'Sandwich', description: 'Paneer with cheese', imageUrl: 'https://images.unsplash.com/photo-1554433607-66b5efe9d304?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Chicken Sandwich', price: 99, category: 'Sandwich', description: 'Grilled chicken', imageUrl: 'https://images.unsplash.com/photo-1619860860774-1e2df8b1bd21?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Tandoori Chicken Sandwich', price: 109, category: 'Sandwich', description: 'Tandoori spiced', imageUrl: 'https://images.unsplash.com/photo-1567223238217-1f480302b115?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Chicken Cheese Sandwich', price: 109, category: 'Sandwich', description: 'Chicken and cheese', imageUrl: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=600&h=400&fit=crop', countInStock: 50 },

  // Momos
  { name: 'Veg Momos', price: 69, category: 'Momos', description: 'Steamed delights', imageUrl: 'https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Tandoori Veg Momos', price: 79, category: 'Momos', description: 'Tandoori flavor', imageUrl: 'https://images.unsplash.com/photo-1582239616238-d65c378563db?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Chicken Momos', price: 99, category: 'Momos', description: 'Minced chicken', imageUrl: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Tandoori Chicken Momos', price: 109, category: 'Momos', description: 'Spiced chicken', imageUrl: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Paneer Momos', price: 89, category: 'Momos', description: 'Stuffed with paneer', imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&h=400&fit=crop', countInStock: 50 },

  // Quick Bites
  { name: 'Cheese Chicken Balls', price: 99, category: 'Quick Bites', description: 'Cheesy & crispy', imageUrl: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Veg Cheese Balls', price: 79, category: 'Quick Bites', description: 'Melted cheese inside', imageUrl: 'https://images.unsplash.com/photo-1585238332058-478aad8fc515?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Fish Finger', price: 99, category: 'Quick Bites', description: 'Crispy fried fish', imageUrl: 'https://images.unsplash.com/photo-1595603816155-bb7429188f61?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Paneer Popcorn', price: 99, category: 'Quick Bites', description: 'Bite sized paneer', imageUrl: 'https://images.unsplash.com/photo-1596649299486-3cdeaafdce4a?w=600&h=400&fit=crop', countInStock: 50 },

  // Wraps
  { name: 'Veg Wrap', price: 69, category: 'Wraps', description: 'Healthy veggies', imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Veg Cheese Wrap', price: 79, category: 'Wraps', description: 'With melted cheese', imageUrl: 'https://images.unsplash.com/photo-1510693003050-482a51f22ba5?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Paneer Wrap', price: 99, category: 'Wraps', description: 'Spiced paneer filling', imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Paneer Cheese Wrap', price: 109, category: 'Wraps', description: 'Paneer & cheese', imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Chicken Wrap', price: 119, category: 'Wraps', description: 'Grilled chicken', imageUrl: 'https://images.unsplash.com/photo-1628840042765-3866da070ec3?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Tandoori Chicken Wrap', price: 129, category: 'Wraps', description: 'Tandoori style', imageUrl: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8dd?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Chicken Cheese Wrap', price: 129, category: 'Wraps', description: 'Chicken & cheese', imageUrl: 'https://images.unsplash.com/photo-1628840042765-3866da070ec3?w=600&h=400&fit=crop', countInStock: 50 },

  // Spring Rolls
  { name: 'Veg Roll', price: 79, category: 'Spring Rolls', description: 'Crispy veg roll', imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Paneer Roll', price: 89, category: 'Spring Rolls', description: 'Paneer stuffed', imageUrl: 'https://images.unsplash.com/photo-1625944111308-c8dc88ec4cde?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Chicken Roll', price: 99, category: 'Spring Rolls', description: 'Chicken stuffed', imageUrl: 'https://images.unsplash.com/photo-1558961363-d1d6cb25ff44?w=600&h=400&fit=crop', countInStock: 50 },

  // Crispy Fried Chicken
  { name: 'Single Piece', price: 80, category: 'Crispy Fried Chicken', description: '1 Pc Fried Chicken', imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Two Piece', price: 150, category: 'Crispy Fried Chicken', description: '2 Pcs Fried Chicken', imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Four Piece', price: 280, category: 'Crispy Fried Chicken', description: '4 Pcs Fried Chicken', imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Eight Piece', price: 550, category: 'Crispy Fried Chicken', description: '8 Pcs Fried Chicken', imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Ten piece', price: 680, category: 'Crispy Fried Chicken', description: '10 Pcs Fried Chicken', imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600&h=400&fit=crop', countInStock: 50 },

  // Hot Wings
  { name: 'Three Piece', price: 69, category: 'Hot Wings', description: '3 Pcs Hot Wings', imageUrl: 'https://images.unsplash.com/photo-1524114664604-cd8133cd67ad?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Five piece', price: 119, category: 'Hot Wings', description: '5 Pcs Hot Wings', imageUrl: 'https://images.unsplash.com/photo-1524114664604-cd8133cd67ad?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Seven Piece', price: 169, category: 'Hot Wings', description: '7 Pcs Hot Wings', imageUrl: 'https://images.unsplash.com/photo-1524114664604-cd8133cd67ad?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Ten Piece', price: 219, category: 'Hot Wings', description: '10 Pcs Hot Wings', imageUrl: 'https://images.unsplash.com/photo-1524114664604-cd8133cd67ad?w=600&h=400&fit=crop', countInStock: 50 },

  // Lolly Pops
  { name: 'Two Piece', price: 89, category: 'Lolly Pops', description: '2 Pcs Lolly Pops', imageUrl: 'https://images.unsplash.com/photo-1569058251502-39c2c62c2f42?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Four Piece', price: 179, category: 'Lolly Pops', description: '4 Pcs Lolly Pops', imageUrl: 'https://images.unsplash.com/photo-1569058251502-39c2c62c2f42?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Eight Piece', price: 349, category: 'Lolly Pops', description: '8 Pcs Lolly Pops', imageUrl: 'https://images.unsplash.com/photo-1569058251502-39c2c62c2f42?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Twelve Piece', price: 519, category: 'Lolly Pops', description: '12 Pcs Lolly Pops', imageUrl: 'https://images.unsplash.com/photo-1569058251502-39c2c62c2f42?w=600&h=400&fit=crop', countInStock: 50 },

  // Boneless Strips
  { name: 'Four Piece', price: 119, category: 'Boneless Strips', description: '4 Pcs Boneless Strips', imageUrl: 'https://images.unsplash.com/photo-1562565652838-8e6f1fbbdfa3?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Six Piece', price: 179, category: 'Boneless Strips', description: '6 Pcs Boneless Strips', imageUrl: 'https://images.unsplash.com/photo-1562565652838-8e6f1fbbdfa3?w=600&h=400&fit=crop', countInStock: 50 },

  // Boneless Popcorn
  { name: 'Medium', price: 79, category: 'Boneless Popcorn', description: 'Medium Popcorn', imageUrl: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Large', price: 139, category: 'Boneless Popcorn', description: 'Large Popcorn', imageUrl: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=600&h=400&fit=crop', countInStock: 50 },

  // Combo Deals
  { name: 'Best of SFC', price: 749, category: 'Combo Deals', description: '5 Crispy, 4 Lollypops, 10 Wings, 1L Drink', imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Burger Combo', price: 189, category: 'Combo Deals', description: 'Crispy Burger, Fries, Drink', imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&h=400&fit=crop', countInStock: 50 },
  { name: '1 Couple Combo', price: 299, category: 'Combo Deals', description: '1 Burger, 1 Sandwich, Popcorn(Mid), 1 Shake', imageUrl: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&h=400&fit=crop', countInStock: 50 },
  { name: '2 Couple Combo', price: 369, category: 'Combo Deals', description: '2 Crispy, 2 Lollypop, 4 Wings, Fries, Drink', imageUrl: 'https://images.unsplash.com/photo-1594212206065-24e548238612?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Mega SFC', price: 949, category: 'Combo Deals', description: '4 Crispy, 5 Lollypops, 5 Wings, 1 Tandoori Pizza(Mid), Large Popcorn, Fries, 1L Drink', imageUrl: 'https://images.unsplash.com/photo-1576458088443-04a19bb13da6?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Mini SFC Combo', price: 519, category: 'Combo Deals', description: '3 Crispy, 3 Lollypop, 3 Wings, 3 Strips, Popcorn(Mid), Fries, 500ml Drink', imageUrl: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=600&h=400&fit=crop', countInStock: 50 },
  { name: 'Pizza Combo', price: 499, category: 'Combo Deals', description: 'Tandoori Pizza, Burger, 5 Wings, Popcorn, Fries, 500ml Drink', imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop', countInStock: 50 }
];

// @desc    Fetch all menu items
// @route   GET /api/menu
// @access  Public
router.get('/', async (req, res) => {
  try {
    const items = await Menu.find({});
    res.json(items);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// @desc    Seed Menu Data
// @route   POST /api/menu/seed
// @access  Public (for dev purposes)
router.post('/seed', async (req, res) => {
  try {
    await Menu.deleteMany();
    const createdItems = await Menu.insertMany(menuItems);
    res.status(201).json(createdItems);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error seeding menu items' });
  }
});

module.exports = router;
