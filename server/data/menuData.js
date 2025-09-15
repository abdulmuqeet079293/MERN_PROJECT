// A helper function to generate different prices for each restaurant
const generatePrices = (basePrice) => {
  const restaurants = [
    { name: 'Pista House', price: basePrice + 15 },
    { name: 'Paradise', price: basePrice + 5 },
    { name: 'Aarnyam', price: basePrice - 10 },
    { name: 'Papadams Blue', price: basePrice + 20 },
    { name: 'President Dhaba', price: basePrice - 5 },
  ];
  return restaurants;
};

// This is the main data object for your menu
const menuData = {
  food: {
    starters: [
      { id: 1, name: "Paneer Tikka", imageUrl: "/images/paneer-tikka.jpg", prices: generatePrices(250) },
      { id: 2, name: "Spring Rolls", imageUrl: "/images/spring-rolls.jpg", prices: generatePrices(180) },
      { id: 3, name: "Chilli Gobi", imageUrl: "/images/chilli-gobi.jpg", prices: generatePrices(220) },
    ],
    mainCourses: [
      { id: 4, name: "Shahi Paneer", imageUrl: "/images/shahi-paneer.jpg", prices: generatePrices(350) },
      { id: 5, name: "Chicken Biryani", imageUrl: "/images/chicken-biryani.jpg", prices: generatePrices(320) },
      { id: 6, name: "Afghani Chicken", imageUrl: "/images/afghani-chicken.jpg", prices: generatePrices(380) },
    ],
  },
  drinks: {
    coldDrinks: [
      { id: 7, name: "Coke", imageUrl: "/images/coke.jpg", prices: generatePrices(40) },
      { id: 8, name: "Mojito", imageUrl:"/images/mojitho.jpg", prices: generatePrices(120) },
      { id: 9, name: "Iced Tea", imageUrl: "/images/iced-tea.jpg", prices: generatePrices(90) },
    ],
    beverages: [
      { id: 10, name: "Hot Coffee", imageUrl: "/images/hot-coffee.jpg", prices: generatePrices(100) },
      { id: 11, name: "Green Tea", imageUrl: "/images/green-tea.jpg", prices: generatePrices(80) },
      { id: 12, name: "Masala Chai", imageUrl: "/images/masala-tea.jpg", prices: generatePrices(60) },
    ],
  },
  sweets: {
    traditional: [
      { id: 13, name: "Gulab Jamun", imageUrl: "/images/gulab-jamun.jpg", prices: generatePrices(150) },
      { id: 14, name: "Jalebi", imageUrl: "/images/jalebi.jpg", prices: generatePrices(120) },
      { id: 15, name: "Rasmalai", imageUrl: "/images/rasmalai.jpg", prices: generatePrices(180) },
    ],
    desserts: [
      { id: 16, name: "Choco Lava Cake", imageUrl: "/images/choco-lava-cake.jpg", prices: generatePrices(160) },
      { id: 17, name: "Brownie with Ice Cream", imageUrl: "/images/brownie-ice-cream.jpg", prices: generatePrices(200) },
      { id: 18, name: "Cheesecake Slice", imageUrl: "/images/cheesecake-slice.jpg", prices: generatePrices(220) },
    ],
  },
};

// This line is crucial for the seeder.js file to be able to use this data
module.exports = menuData;

