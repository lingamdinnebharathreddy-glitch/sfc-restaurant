const fs = require('fs');

const rawInput = `
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781254850/OIP.YiJtgruYuOoOfUi5gCF-BAHaHa_c3vv1v.webp--- tandoori  chicken pizza
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781255227/chicken-pizza-spicy-lamb-keema-pizza-this-pizza-would-be-flavorful-tasty_1101743-79_sybgzv.jpg --- kheema chicken pizza
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781255606/OIP.N-AqsALdaIYaBpf9z_0smAHaI9_jw4qm0.webp-hot dog pizza
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781255713/OIP.eaMKycv5sB0FS8H0Z0zK8AHaEK_wrpvyv.webp- veg cheese pizza
https://thf.bing.com/th/id/OIP.7xSLegz_-h7RE1lpBUdR-gHaEJ?w=333&h=187&c=7&r=0&o=7&cb=thfc1falcon2&dpr=1.3&pid=1.7&rm=3-- veg specialpizza
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781256024/vmxnyhe37ygwumgucswu.webp--mushroom pizza
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781256361/tandoori-paneer-pizza-side-view_1170794-93971_girdax.jpg-panner pizza
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781256547/WhatsApp_Image_2026-06-11_at_4.58.25_PM_j6ttnn.jpg--sweetcorn pizza
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781256950/WhatsApp_Image_2026-06-12_at_3.04.03_PM_imygwu.jpg-- blue blue curaco
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781257127/WhatsApp_Image_2026-06-12_at_3.08.05_PM_fcp1f3.jpg-green apple
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781257260/WhatsApp_Image_2026-06-12_at_3.10.38_PM_zajnz1.jpg- mint mojito
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781257615/WhatsApp_Image_2026-06-12_at_3.16.41_PM_vjnqgv.jpg- water melon mojito
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781258119/WhatsApp_Image_2026-06-12_at_3.24.22_PM_uhwtww.jpg-oreo milk shake
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781258323/WhatsApp_Image_2026-06-12_at_3.28.02_PM_hcm2lu.jpg-- vanilla milkshake
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781258847/chocolate-milk-shake-1-600x450_sg9gke.jpg-kitkat milk shake
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781259149/OIP.0p6wkn2QU4dZ9fOEr1KWTQAAAA_nllr6x.webp-strawberry milk shake
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781259299/OIP.QHg7xpOJNr6VK1pPJmVL3gHaNL_tyhciu.webp-butterscootch milk  shake
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781259463/OIP.0kR-nIkf2_-MvWgJ2rQWWQAAAA_rnwrck.jpg-blackcurrent milk shake
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781259582/OIP.wSUYyH4DvS6tujn4TCZ3BQHaKl_wimqyb.webp-chocolate milkshake
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781259699/OIP.EMk61lZO8rfpLMMzFbyM9wHaLJ_hhqvro.webp-mango milkshake
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781259895/OIP.MgT7Yt7c7C4kiaq4MndmlQHaHa_xvgcvy.webp--cheese corn nuggets
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781407021/lkaftbdsexs7osncjxje.jpg-chicken nuggets
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781419311/OIP.JKzBEGMX83VHJPSbQbAX9QHaFj_x82xqp.jpg-veg nuggets
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781419707/OIP.dP_VzjY_XiZv5tfGi0FxuwHaEK_vupi4g.webp-veg popcorn
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781420206/WhatsApp_Image_2026-06-14_at_12.25.19_PM_uktgub.jpg-veg strips
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781420280/zio8gxpx3gq541pkbjsn.webp-salt French fries
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781420400/OIP.lf6chq1RDevswl43k6umywHaFj_t6rerv.webp-peri peri French fries
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781420480/OIP.lNP5Snhl6DDomA8Mg0JcswHaHa_qmpzfk.webp-cheese French fries
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781420853/OIP.5TjwMHMED0VY-dabZDjlxAHaHa_qlfnav.webp-chicken patty burger
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781420979/OIP.WzFCtI0TAv5ybsTAQUvOSQHaE8_lwumaj.webp-crispy chicken burger
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781421102/OIP.bZzh-uiQckyWxnoQuN7OjAHaE8_dxqked.webphttps://res.cloudinary.com/dbt4myzmh/image/upload/v1781421206/OIP.MjWKrdxQtcpHzmogUhMTRwHaFj_rpmad7.webp-chicken cheese burger
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781421320/OIP.IPcYD75g2J2u_UwsvHDULQHaEJ_dnmclj.webp-tandoori chicken burger
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781421537/OIP.uqkhRKmgvHPX7GjdyPhgwQHaHa_gxl0kh.webp-double chicken burger
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781421612/OIP.HFcGIQIlegLvKzxi9_YLhwHaHa_ehiofo.webp-double chicken cheese burger
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781421744/OIP.36zUJWwqer7nNmCvSVHZYgHaHa_fqdfvo.webp-veg burger
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781422103/OIP.sZVN1ocORtrJjpDSA6aN5wHaFx_zltwlj.webp-paneer burger
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781422160/OIP.QPJw8BmlYvr_ue8Y15WMpAHaE7_mv0xvx.webp-veg cheese burger
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781422557/x5hjjfh6lpfhh0lznrzd.webp-panner cheeseburger
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781422690/OIP.Xb7-ILZd-GH7ypbVh3bkgQHaE7_cnac7m.webp-veg- sandwich 
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781422879/WhatsApp_Image_2026-06-14_at_1.10.47_PM_tom8bk.jpg-panner sandwich
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781422938/OIP.NgUnFU1lVHCf0ohhQlkEwgHaE8_a5ae8d.webp-paneer cheese sandwich
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781423442/WhatsApp_Image_2026-06-14_at_1.20.10_PM_qpvwcm.jpg-chicken sandwich
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781423589/WhatsApp_Image_2026-06-14_at_1.22.01_PM_n7ft1t.jpg-tandoori chicken sandwich
https://res.cloudinary.com/dbt4myzmh/image/upload/v1781423638/WhatsApp_Image_2026-06-14_at_1.23.24_PM_trwvpl.jpg-chicken cheese sandwich
Crispy fried chicken one piece - https://res.cloudinary.com/du3fvxchg/image/upload/v1781249851/a-close-up-shot-of-a-single-crispy-fried-chicken-drumstick-on-a-transparent-background-png_ucy3uz.png
Crispy fried chicken two piece - https://res.cloudinary.com/du3fvxchg/image/upload/v1781254299/1465849532898_lauogp.webp
Crispy fried chicken four piece - https://res.cloudinary.com/du3fvxchg/image/upload/v1781254480/four-pieces-of-crispy-fried-chicken-drumsticks-isolated-on-a-transparent-background-png_fod39r.png
Crispy fried chicken eight piece - https://res.cloudinary.com/du3fvxchg/image/upload/v1781254579/images_kteh5m.jpg
Crispy fried chicken ten piece - https://res.cloudinary.com/du3fvxchg/image/upload/v1781254670/jp1vjkrx5knyeie1odal.jpg
Hot wings three piece - https://res.cloudinary.com/du3fvxchg/image/upload/v1781254742/images_u7yqhd.jpg
Hot wings five piece - https://res.cloudinary.com/du3fvxchg/image/upload/v1781254846/images_wih0fo.jpg
Hot wings seven piece - https://res.cloudinary.com/du3fvxchg/image/upload/v1781254998/lgdc9lep3olwoos91zaf.jpg
Hot wings ten piece - https://res.cloudinary.com/du3fvxchg/image/upload/v1781255061/images_bzpy7g.jpg
lolly pop two piece - https://res.cloudinary.com/du3fvxchg/image/upload/v1781255169/maxresdefault_gcm12m.jpg
lolly pop four piece - https://res.cloudinary.com/du3fvxchg/image/upload/v1781255304/kv67pg2o_chicken-lollipop_625x300_25_November_19_rknfh2.jpg
lolly pop eight  piece - https://res.cloudinary.com/du3fvxchg/image/upload/v1781255348/images_io7zyi.jpg
lolly pop twelve piece - https://res.cloudinary.com/du3fvxchg/image/upload/v1781255428/images_bivnx0.jpg
boneless strips four piece - https://res.cloudinary.com/du3fvxchg/image/upload/v1781255497/boneless-chicken-strips-isolated-on-600w-2733874033_hc7dtw.jpg
bone less strips six piece - https://res.cloudinary.com/du3fvxchg/image/upload/v1781255582/images_reqhbb.jpg
Boneless popcorn medium - https://res.cloudinary.com/du3fvxchg/image/upload/v1781255687/images_rjje9p.jpg
boneless popcorn large - https://res.cloudinary.com/du3fvxchg/image/upload/v1781255740/Popcorn-Chicken-600x600_i3l8za.jpg
Burger combo - Crispy chicken burger + French fries + drink - https://res.cloudinary.com/du3fvxchg/image/upload/v1781256125/7c149918-e7ec-4796-8e48-3ecec5cb5cb4_7e9a0ed3-2977-4675-920b-5c0fd8312a88_exfmhc.jpg
Name: Best of SFC 5 Crispy chicken 4 lollypops 10 hot wings 1L cool drink -https://res.cloudinary.com/du3fvxchg/image/upload/v1781256436/a30avxzbeu6xhawl5nvh.jpg
1 couple combo - https://res.cloudinary.com/du3fvxchg/image/upload/v1781256707/image-5NB0GV-1778160677_esvvci.jpg
2 couple combo - https://res.cloudinary.com/du3fvxchg/image/upload/v1781256785/images_tvek2r.jpg
Mega SFC - https://res.cloudinary.com/du3fvxchg/image/upload/v1781257032/fast-food-crispy-chicken-wingsbreadfrench-fries-and-pizza-on-wood-background-MY0CTT_vxxvp3.jpg
mini SFC Combo - https://res.cloudinary.com/du3fvxchg/image/upload/v1781257232/xkj1apakl5e9vnq50rbq.jpg
Pizza combo - https://res.cloudinary.com/du3fvxchg/image/upload/v1781257375/images_dlosac.jpg
veg momos - https://res.cloudinary.com/du3fvxchg/image/upload/v1781258128/veg-momos-recipe_brytjz.jpg
tandoori veg momos - https://res.cloudinary.com/du3fvxchg/image/upload/v1781258193/b2hpetrbmbwogram8qf1.jpg
chicken momos - https://res.cloudinary.com/du3fvxchg/image/upload/v1781258237/i4hvkehzwgq8anjsaznq.jpg
tandoori chicken momos - https://res.cloudinary.com/du3fvxchg/image/upload/v1781258283/kzkydlm4prqnk6ozbms4.jpg
paneer momos - https://res.cloudinary.com/du3fvxchg/image/upload/v1781258332/images_re0ysw.jpg
cheese chicken balls - https://res.cloudinary.com/du3fvxchg/image/upload/v1781258374/bkdareyeseazlrosubms.jpg
veg cheese balls - https://res.cloudinary.com/du3fvxchg/image/upload/v1781258457/hq720_trw72j.jpg
fish finger - https://res.cloudinary.com/du3fvxchg/image/upload/v1781258493/Popcorn-Crusted-Fish-Fingers_srgvwo.jpg
paneer popcorn - https://res.cloudinary.com/du3fvxchg/image/upload/v1781258544/images_mk2z4i.jpg
veg roll - https://res.cloudinary.com/du3fvxchg/image/upload/v1781258712/rhb1dtohnznzlqiwfffo.jpg
paneer roll - https://res.cloudinary.com/du3fvxchg/image/upload/v1781258777/66474043_wxetrc.jpg
chicken roll -  https://res.cloudinary.com/du3fvxchg/image/upload/v1781258822/nooqhzsrjh5qyr4zrwk3.jpg
veg wrap - https://res.cloudinary.com/du3fvxchg/image/upload/v1781258866/xosko8jayokbkz0j2prt.jpg
veg cheese wrap - https://res.cloudinary.com/du3fvxchg/image/upload/v1781258909/l2ylc6o2e1qvsmtzp3pt.jpg
paneer wrap - https://res.cloudinary.com/du3fvxchg/image/upload/v1781258962/eyx7ormic1n40ecppavm.jpg
paneer cheese wrap - https://res.cloudinary.com/du3fvxchg/image/upload/v1781259031/j5wjdpe247iypaxcut6l.jpg
chicken wrap - https://res.cloudinary.com/du3fvxchg/image/upload/v1781259106/mktuoqqxkkni343srcu3.jpg
tandoori chicken wrap - https://res.cloudinary.com/du3fvxchg/image/upload/v1781259156/z6vw1rk7aivj0mrjgrvy.jpg
chicken cheese wrap - https://res.cloudinary.com/du3fvxchg/image/upload/v1781259205/vfy1lwutvmvf0ok5gjt8.jpg
`;

const lines = rawInput.split('\n').map(l => l.trim()).filter(l => l);

const urlNameMap = [];

for (const line of lines) {
  if (line.includes('https://res.cloudinary.com/dbt4myzmh/image/upload/v1781421102/OIP.bZzh-uiQckyWxnoQuN7OjAHaE8_dxqked.webphttps://res.cloudinary.com/dbt4myzmh/image/upload/v1781421206/OIP.MjWKrdxQtcpHzmogUhMTRwHaFj_rpmad7.webp-chicken cheese burger')) {
    // Edge case handling for this weird line
    urlNameMap.push({
      url: 'https://res.cloudinary.com/dbt4myzmh/image/upload/v1781421206/OIP.MjWKrdxQtcpHzmogUhMTRwHaFj_rpmad7.webp',
      name: 'chicken cheese burger'
    });
    continue;
  }
  
  // Find the URL part
  let urlMatch = line.match(/(https?:\/\/[^\s]+)/);
  if (urlMatch) {
    let url = urlMatch[1];
    
    // Now remove the URL from the string to get the name
    let remainder = line.replace(url, '').trim();
    // remove leading or trailing hyphens
    remainder = remainder.replace(/^-+/, '').replace(/-+$/, '').trim();
    remainder = remainder.replace('Name: ', '').trim();
    
    if (url.endsWith('-')) {
        url = url.slice(0, -1);
    }
    
    // some names are stuck at the end of the URL like .jpg-panner sandwich
    if (url.match(/\.(jpg|png|webp|jpeg)-/)) {
        let parts = url.split(/-([a-zA-Z\s]+)$/);
        if (parts.length > 1) {
            url = parts[0];
            remainder = parts[1];
        }
    }
    
    urlNameMap.push({ url, name: remainder });
  }
}

console.log("Parsed mapping count:", urlNameMap.length);

// Load previous original state
const originalMenuDataRaw = fs.readFileSync('./frontend/src/data/menuData.js', 'utf8');
const originalMenuData = eval(originalMenuDataRaw.replace('export const menuData =', ''));

let matchCount = 0;
const unmatched = [];

for (const item of urlNameMap) {
  const normInputName = item.name.toLowerCase().replace(/[^a-z0-9]/g, '');
  let bestMatch = null;
  let bestScore = 0;
  
  for (const dbItem of originalMenuData) {
    const normDbName = dbItem.name.toLowerCase().replace(/[^a-z0-9]/g, '');
    
    if (normInputName === normDbName) {
      bestMatch = dbItem;
      bestScore = 100;
      break;
    }
    
    if (normDbName.includes(normInputName) || normInputName.includes(normDbName)) {
      if (normDbName.length > 0) {
         let score = Math.min(normDbName.length, normInputName.length) / Math.max(normDbName.length, normInputName.length) * 90;
         if (score > bestScore) {
           bestScore = score;
           bestMatch = dbItem;
         }
      }
    }
  }
  
  if (bestMatch && bestScore > 40) {
    console.log(`Matched: [${item.name}] -> [${bestMatch.name}]`);
    bestMatch.imageUrl = item.url;
    matchCount++;
  } else {
    // try aliases
    let aliasMap = {
      'panner': 'paneer',
      'butterscootch': 'butterscotch',
      'blackcurrent': 'black currant',
      'salt': 'salted',
      'cool drink': 'coke',
      'lollypop': 'lollipop',
      'bone less': 'boneless',
      'veg specialpizza': 'veg supreme pizza',
      'sweetcorn pizza': 'golden corn pizza',
      'blue blue curaco': 'blue curacao',
      'hot dog pizza': 'chicken sausage pizza'
    };
    
    let aliasInputName = normInputName;
    for (let k in aliasMap) {
        aliasInputName = aliasInputName.replace(k.replace(/[^a-z0-9]/g,''), aliasMap[k].replace(/[^a-z0-9]/g,''));
    }
    
    for (const dbItem of originalMenuData) {
        const normDbName = dbItem.name.toLowerCase().replace(/[^a-z0-9]/g, '');
        if (normDbName.includes(aliasInputName) || aliasInputName.includes(normDbName)) {
          bestMatch = dbItem;
          break;
        }
    }
    
    if (bestMatch) {
       console.log(`Matched (Alias): [${item.name}] -> [${bestMatch.name}]`);
       bestMatch.imageUrl = item.url;
       matchCount++;
    } else {
       console.log(`NO MATCH: [${item.name}]`);
       unmatched.push(item);
    }
  }
}

console.log(`Successfully mapped ${matchCount} out of ${urlNameMap.length} provided images.`);
if (unmatched.length > 0) console.log("Unmatched:", unmatched);

const outputData = `export const menuData = ${JSON.stringify(originalMenuData, null, 2)};`;

fs.writeFileSync('./frontend/src/data/menuData.js', outputData);
console.log('menuData.js updated successfully.');
