const fs = require('fs');

const { menuData } = require('./frontend/src/data/menuData.js');

const map = [
  { name: 'Tandoori Chicken Pizza (Mid)', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781254850/OIP.YiJtgruYuOoOfUi5gCF-BAHaHa_c3vv1v.webp' },
  { name: 'Tandoori Chicken Pizza (Large)', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781254850/OIP.YiJtgruYuOoOfUi5gCF-BAHaHa_c3vv1v.webp' },
  { name: 'Kheema Chicken Pizza (Mid)', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781255227/chicken-pizza-spicy-lamb-keema-pizza-this-pizza-would-be-flavorful-tasty_1101743-79_sybgzv.jpg' },
  { name: 'Kheema Chicken Pizza (Large)', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781255227/chicken-pizza-spicy-lamb-keema-pizza-this-pizza-would-be-flavorful-tasty_1101743-79_sybgzv.jpg' },
  { name: 'Hot Dog Pizza (Mid)', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781255606/OIP.N-AqsALdaIYaBpf9z_0smAHaI9_jw4qm0.webp' },
  { name: 'Hot Dog Pizza (Large)', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781255606/OIP.N-AqsALdaIYaBpf9z_0smAHaI9_jw4qm0.webp' },
  { name: 'Veg Cheese Pizza (Mid)', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781255713/OIP.eaMKycv5sB0FS8H0Z0zK8AHaEK_wrpvyv.webp' },
  { name: 'Veg Cheese Pizza (Large)', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781255713/OIP.eaMKycv5sB0FS8H0Z0zK8AHaEK_wrpvyv.webp' },
  { name: 'Veg Special Pizza (Mid)', url: 'https://thf.bing.com/th/id/OIP.7xSLegz_-h7RE1lpBUdR-gHaEJ?w=333&h=187&c=7&r=0&o=7&cb=thfc1falcon2&dpr=1.3&pid=1.7&rm=3' },
  { name: 'Veg Special Pizza (Large)', url: 'https://thf.bing.com/th/id/OIP.7xSLegz_-h7RE1lpBUdR-gHaEJ?w=333&h=187&c=7&r=0&o=7&cb=thfc1falcon2&dpr=1.3&pid=1.7&rm=3' },
  { name: 'Mushroom Pizza (Mid)', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781256024/vmxnyhe37ygwumgucswu.webp' },
  { name: 'Mushroom Pizza (Large)', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781256024/vmxnyhe37ygwumgucswu.webp' },
  { name: 'Paneer Pizza (Mid)', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781256361/tandoori-paneer-pizza-side-view_1170794-93971_girdax.jpg' },
  { name: 'Paneer Pizza (Large)', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781256361/tandoori-paneer-pizza-side-view_1170794-93971_girdax.jpg' },
  { name: 'Sweet Corn Pizza (Mid)', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781256547/WhatsApp_Image_2026-06-11_at_4.58.25_PM_j6ttnn.jpg' },
  { name: 'Sweet Corn Pizza (Large)', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781256547/WhatsApp_Image_2026-06-11_at_4.58.25_PM_j6ttnn.jpg' },

  { name: 'Blue Curacao', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781256950/WhatsApp_Image_2026-06-12_at_3.04.03_PM_imygwu.jpg' },
  { name: 'Green Apple', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781257127/WhatsApp_Image_2026-06-12_at_3.08.05_PM_fcp1f3.jpg' },
  { name: 'Mint Mojito', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781257260/WhatsApp_Image_2026-06-12_at_3.10.38_PM_zajnz1.jpg' },
  { name: 'Water Melon', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781257615/WhatsApp_Image_2026-06-12_at_3.16.41_PM_vjnqgv.jpg' },
  
  { name: 'Vennila Milk Shake', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781258323/WhatsApp_Image_2026-06-12_at_3.28.02_PM_hcm2lu.jpg' },
  { name: 'Kit kat Shake', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781258847/chocolate-milk-shake-1-600x450_sg9gke.jpg' },
  { name: 'Oreo', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781258119/WhatsApp_Image_2026-06-12_at_3.24.22_PM_uhwtww.jpg' },
  { name: 'Strawberry', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781259149/OIP.0p6wkn2QU4dZ9fOEr1KWTQAAAA_nllr6x.webp' }, // both Strawberry items
  { name: 'Butterscotch', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781259299/OIP.QHg7xpOJNr6VK1pPJmVL3gHaNL_tyhciu.webp' },
  { name: 'Black Currant', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781259463/OIP.0kR-nIkf2_-MvWgJ2rQWWQAAAA_rnwrck.jpg' },
  { name: 'Chocolate', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781259582/OIP.wSUYyH4DvS6tujn4TCZ3BQHaKl_wimqyb.webp' },
  { name: 'Mango', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781259699/OIP.EMk61lZO8rfpLMMzFbyM9wHaLJ_hhqvro.webp' },

  { name: 'Cheese Corn Nuggets', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781259895/OIP.MgT7Yt7c7C4kiaq4MndmlQHaHa_xvgcvy.webp' },
  { name: 'Chicken Nuggets', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781407021/lkaftbdsexs7osncjxje.jpg' },
  { name: 'Veg Nuggets', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781419311/OIP.JKzBEGMX83VHJPSbQbAX9QHaFj_x82xqp.jpg' },
  { name: 'Veg Popcorn', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781419707/OIP.dP_VzjY_XiZv5tfGi0FxuwHaEK_vupi4g.webp' },
  { name: 'Veg Strips', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781420206/WhatsApp_Image_2026-06-14_at_12.25.19_PM_uktgub.jpg' },

  { name: 'Salt French Fries', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781420280/zio8gxpx3gq541pkbjsn.webp' },
  { name: 'Peri Peri French Fries', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781420400/OIP.lf6chq1RDevswl43k6umywHaFj_t6rerv.webp' },
  { name: 'Cheese French Fries', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781420480/OIP.lNP5Snhl6DDomA8Mg0JcswHaHa_qmpzfk.webp' },

  { name: 'Chicken Patty Burger', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781420853/OIP.5TjwMHMED0VY-dabZDjlxAHaHa_qlfnav.webp' },
  { name: 'Crispy Chicken Burger', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781420979/OIP.WzFCtI0TAv5ybsTAQUvOSQHaE8_lwumaj.webp' },
  { name: 'Chicken Cheese Burger', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781421206/OIP.MjWKrdxQtcpHzmogUhMTRwHaFj_rpmad7.webp' },
  { name: 'Tandoori Chicken Burger', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781421320/OIP.IPcYD75g2J2u_UwsvHDULQHaEJ_dnmclj.webp' },
  { name: 'Double Chicken Burger', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781421537/OIP.uqkhRKmgvHPX7GjdyPhgwQHaHa_gxl0kh.webp' },
  { name: 'Double Cheese Chicken Burger', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781421612/OIP.HFcGIQIlegLvKzxi9_YLhwHaHa_ehiofo.webp' },
  
  { name: 'Veg Burger', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781421744/OIP.36zUJWwqer7nNmCvSVHZYgHaHa_fqdfvo.webp' },
  { name: 'Paneer Burger', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781422103/OIP.sZVN1ocORtrJjpDSA6aN5wHaFx_zltwlj.webp' },
  { name: 'Veg Cheese Burger', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781422160/OIP.QPJw8BmlYvr_ue8Y15WMpAHaE7_mv0xvx.webp' },
  { name: 'Paneer Cheese Burger', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781422557/x5hjjfh6lpfhh0lznrzd.webp' },

  { name: 'Veg Sandwich', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781422690/OIP.Xb7-ILZd-GH7ypbVh3bkgQHaE7_cnac7m.webp' },
  { name: 'Veg Cheese Sandwich', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781422690/OIP.Xb7-ILZd-GH7ypbVh3bkgQHaE7_cnac7m.webp' },
  { name: 'Paneer Sandwich', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781422879/WhatsApp_Image_2026-06-14_at_1.10.47_PM_tom8bk.jpg' },
  { name: 'Paneer Cheese Sandwich', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781422938/OIP.NgUnFU1lVHCf0ohhQlkEwgHaE8_a5ae8d.webp' },
  { name: 'Chicken Sandwich', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781423442/WhatsApp_Image_2026-06-14_at_1.20.10_PM_qpvwcm.jpg' },
  { name: 'Tandoori Chicken Sandwich', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781423589/WhatsApp_Image_2026-06-14_at_1.22.01_PM_n7ft1t.jpg' },
  { name: 'Chicken Cheese Sandwich', url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781423638/WhatsApp_Image_2026-06-14_at_1.23.24_PM_trwvpl.jpg' },

  { name: 'Veg Momos', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781258128/veg-momos-recipe_brytjz.jpg' },
  { name: 'Tandoori Veg Momos', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781258193/b2hpetrbmbwogram8qf1.jpg' },
  { name: 'Chicken Momos', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781258237/i4hvkehzwgq8anjsaznq.jpg' },
  { name: 'Tandoori Chicken Momos', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781258283/kzkydlm4prqnk6ozbms4.jpg' },
  { name: 'Paneer Momos', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781258332/images_re0ysw.jpg' },

  { name: 'Cheese Chicken Balls', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781258374/bkdareyeseazlrosubms.jpg' },
  { name: 'Veg Cheese Balls', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781258457/hq720_trw72j.jpg' },
  { name: 'Fish Finger', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781258493/Popcorn-Crusted-Fish-Fingers_srgvwo.jpg' },
  { name: 'Paneer Popcorn', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781258544/images_mk2z4i.jpg' },

  { name: 'Veg Wrap', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781258866/xosko8jayokbkz0j2prt.jpg' },
  { name: 'Veg Cheese Wrap', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781258909/l2ylc6o2e1qvsmtzp3pt.jpg' },
  { name: 'Paneer Wrap', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781258962/eyx7ormic1n40ecppavm.jpg' },
  { name: 'Paneer Cheese Wrap', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781259031/j5wjdpe247iypaxcut6l.jpg' },
  { name: 'Chicken Wrap', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781259106/mktuoqqxkkni343srcu3.jpg' },
  { name: 'Tandoori Chicken Wrap', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781259156/z6vw1rk7aivj0mrjgrvy.jpg' },
  { name: 'Chicken Cheese Wrap', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781259205/vfy1lwutvmvf0ok5gjt8.jpg' },

  { name: 'Veg Roll', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781258712/rhb1dtohnznzlqiwfffo.jpg' },
  { name: 'Paneer Roll', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781258777/66474043_wxetrc.jpg' },
  { name: 'Chicken Roll', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781258822/nooqhzsrjh5qyr4zrwk3.jpg' },

  { name: 'Single Piece', category: 'Crispy Fried Chicken', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781249851/a-close-up-shot-of-a-single-crispy-fried-chicken-drumstick-on-a-transparent-background-png_ucy3uz.png' },
  { name: 'Two Piece', category: 'Crispy Fried Chicken', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781254299/1465849532898_lauogp.webp' },
  { name: 'Four Piece', category: 'Crispy Fried Chicken', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781254480/four-pieces-of-crispy-fried-chicken-drumsticks-isolated-on-a-transparent-background-png_fod39r.png' },
  { name: 'Eight Piece', category: 'Crispy Fried Chicken', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781254579/images_kteh5m.jpg' },
  { name: 'Ten piece', category: 'Crispy Fried Chicken', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781254670/jp1vjkrx5knyeie1odal.jpg' },

  { name: 'Three Piece', category: 'Hot Wings', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781254742/images_u7yqhd.jpg' },
  { name: 'Five piece', category: 'Hot Wings', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781254846/images_wih0fo.jpg' },
  { name: 'Seven Piece', category: 'Hot Wings', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781254998/lgdc9lep3olwoos91zaf.jpg' },
  { name: 'Ten Piece', category: 'Hot Wings', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781255061/images_bzpy7g.jpg' },

  { name: 'Two Piece', category: 'Lolly Pops', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781255169/maxresdefault_gcm12m.jpg' },
  { name: 'Four Piece', category: 'Lolly Pops', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781255304/kv67pg2o_chicken-lollipop_625x300_25_November_19_rknfh2.jpg' },
  { name: 'Eight Piece', category: 'Lolly Pops', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781255348/images_io7zyi.jpg' },
  { name: 'Twelve Piece', category: 'Lolly Pops', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781255428/images_bivnx0.jpg' },

  { name: 'Four Piece', category: 'Boneless Strips', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781255497/boneless-chicken-strips-isolated-on-600w-2733874033_hc7dtw.jpg' },
  { name: 'Six Piece', category: 'Boneless Strips', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781255582/images_reqhbb.jpg' },

  { name: 'Medium', category: 'Boneless Popcorn', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781255687/images_rjje9p.jpg' },
  { name: 'Large', category: 'Boneless Popcorn', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781255740/Popcorn-Chicken-600x600_i3l8za.jpg' },

  { name: 'Burger Combo', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781256125/7c149918-e7ec-4796-8e48-3ecec5cb5cb4_7e9a0ed3-2977-4675-920b-5c0fd8312a88_exfmhc.jpg' },
  { name: 'Best of SFC', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781256436/a30avxzbeu6xhawl5nvh.jpg' },
  { name: '1 Couple Combo', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781256707/image-5NB0GV-1778160677_esvvci.jpg' },
  { name: '2 Couple Combo', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781256785/images_tvek2r.jpg' },
  { name: 'Mega SFC', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781257032/fast-food-crispy-chicken-wingsbreadfrench-fries-and-pizza-on-wood-background-MY0CTT_vxxvp3.jpg' },
  { name: 'Mini SFC Combo', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781257232/xkj1apakl5e9vnq50rbq.jpg' },
  { name: 'Pizza Combo', url: 'https://res.cloudinary.com/du3fvxchg/image/upload/v1781257375/images_dlosac.jpg' },
];

let updatedCount = 0;

menuData.forEach(item => {
  let matchedRule = null;
  if (item.category && map.find(m => m.name === item.name && m.category === item.category)) {
      matchedRule = map.find(m => m.name === item.name && m.category === item.category);
  } else {
      matchedRule = map.find(m => m.name === item.name && !m.category);
  }

  if (matchedRule) {
      item.imageUrl = matchedRule.url;
      updatedCount++;
  } else {
      console.log('Missed:', item.name, item.category);
  }
});

console.log('Updated exactly', updatedCount, 'items.');

const outputData = `export const menuData = ${JSON.stringify(menuData, null, 2)};`;
fs.writeFileSync('./frontend/src/data/menuData.js', outputData);
console.log('menuData.js overwritten exactly.');
