/*
 * Gold Coins Club & Resort — menu data
 * ------------------------------------------------------------------
 * Source files (scanned PDFs, no text layer — transcribed visually):
 *   - Restaurant_Menu_compressed.pdf  (30 pages)
 *   - Bar_Meny_2025_compressed.pdf    (4 pages)  [file name as supplied; "Meny" = "Menu"]
 *
 * Date transcribed: 18 August 2026
 *
 * Prices are in INR, exactly as printed on the menus.
 * GST: the restaurant menu prints "GST as applicable" in its footer; it does NOT
 * state whether printed prices are inclusive or exclusive of GST. The bar menu
 * makes no statement about GST at all. No service charge is mentioned on either
 * menu. Nothing beyond what is printed has been assumed here.
 *
 * Spellings were corrected to standard English / standard culinary spelling
 * during transcription (e.g. "Budwiser" -> "Budweiser", "Margrita" -> "Margarita",
 * "Panner" -> "Paneer", "Nasi Goring" -> "Nasi Goreng"). Genuine Indian dish names
 * are kept in their conventional spelling. Dish identity, prices and section order
 * are unchanged from the printed menus.
 *
 * Decorative / photographic pages carrying no menu content were skipped:
 *   Restaurant PDF pages 1, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 30
 *   (page 28 is a photo page but carries the footer note reproduced above).
 *   Bar PDF page 1 (cover).
 */

export interface MenuItem {
  name: string;
  description?: string;
  priceINR: number | null;      // null if no price is printed
  veg?: boolean;                // true = vegetarian, false = non-veg, undefined = unclear
  /** e.g. '30 ml' / '60 ml' / 'Bottle' for bar items with multiple prices */
  variants?: { label: string; priceINR: number }[];
}

export interface MenuSection {
  title: string;
  note?: string;
  items: MenuItem[];
}

export interface Menu {
  name: string;
  note?: string;
  sections: MenuSection[];
}

export const RESTAURANT_MENU: Menu = {
  name: 'Restaurant Menu',
  note:
    'Lunch & Dinner: 12.00 PM to 3.00 PM & 7.00 PM to 11.00 PM. Evening Menu: 3.00 PM to 7.00 PM. ' +
    'Items subject to availability. Kindly allow 20-25 minutes for the preparation of your order. GST as applicable.',
  sections: [
    {
      title: 'Soup - Veg',
      note: 'All soups in this section are priced at 140',
      items: [
        {
          name: 'Adrak Ka Shorba',
          description: 'A fine blend of lentil flavoured with ginger and bay leaf.',
          priceINR: 140,
          veg: true,
        },
        {
          name: 'Dhaniya Shorba',
          description: 'A smooth puree of fresh coriander with lentil spiced with cumin and garlic.',
          priceINR: 140,
          veg: true,
        },
        {
          name: 'Minestrone Soup',
          description: 'A fine broth of tomato and seasonal vegetables flavoured with fresh basil.',
          priceINR: 140,
          veg: true,
        },
        {
          name: 'Choice of Cream Soup - Mushroom / Broccoli / Tomato',
          description:
            'The all-time favourite soup with choice of mushroom, broccoli or tomato with crispy golden croutons and a dash of cream.',
          priceINR: 140,
          veg: true,
        },
        {
          name: 'Sweet Corn Veg Soup',
          description: 'A fine blend of vegetables and sweet corn cream.',
          priceINR: 140,
          veg: true,
        },
        {
          name: 'Veg Manchow Soup',
          description: 'A fine blend of vegetables, mushroom and spices garnished with fried noodles.',
          priceINR: 140,
          veg: true,
        },
        {
          name: 'Seven Happiness Soup',
          description: 'A thick oriental soup with a fine mix of seven vegetables.',
          priceINR: 140,
          veg: true,
        },
        {
          name: 'Light Carrot Soup with Cream',
          description: 'A thick carrot soup seasoned with bell pepper and topped with fresh cream.',
          priceINR: 140,
          veg: true,
        },
      ],
    },
    {
      title: 'Soup - Non Veg',
      note: 'All soups in this section are priced at 160',
      items: [
        {
          name: 'Lung Fung Chicken Soup',
          description: 'A smooth puree of fresh coriander with lentil spiced with cumin and garlic.',
          priceINR: 160,
          veg: false,
        },
        {
          name: 'Sweet Corn Chicken Soup',
          description: 'A fine blend of sweet corn with chicken broth and topped with sliced chicken.',
          priceINR: 160,
          veg: false,
        },
        {
          name: 'Hot & Sour Chicken Soup',
          description: 'A spicy oriental chicken soup with vegetable, ginger & garlic and topped with sliced chicken.',
          priceINR: 160,
          veg: false,
        },
        {
          name: 'Chicken Egg Drop Soup',
          description: 'A fine blend of chicken stock with beaten egg and topped with minced chicken.',
          priceINR: 160,
          veg: false,
        },
        {
          name: 'Chicken Clear Soup',
          description: 'Carrot, onions, garlic cloves, thyme, lemongrass and water covering the chicken.',
          priceINR: 160,
          veg: false,
        },
        {
          name: 'Cream of Chicken Soup',
          description:
            'Smooth and velvety chicken soup, flavoured with selected herbs garnished with diced chicken and cream.',
          priceINR: 160,
          veg: false,
        },
        {
          name: 'Chicken Spinach Soup',
          description:
            'Spinach flavoured chicken soup with selected herbs and garnished with diced chicken and cream.',
          priceINR: 160,
          veg: false,
        },
      ],
    },
    {
      title: 'Salads - Veg',
      items: [
        {
          name: 'Waldorf Veg Salad',
          description: 'A fine mixture of fresh apples, walnuts dressed in mayonnaise and served on a bed of lettuce.',
          priceINR: 170,
          veg: true,
        },
        {
          name: 'Greek Salad',
          description:
            'A fine mixture of lettuce, sliced cucumbers & fresh orange typically seasoned with salt and tortilla chips and dressed with olive oil.',
          priceINR: 170,
          veg: true,
        },
        {
          name: 'Pineapple Pasta Salad',
          description: 'Pasta marinated with mayonnaise, nuts & coloured bell pepper.',
          priceINR: 170,
          veg: true,
        },
        {
          name: 'Russian Salad',
          description: 'A tasty mixture of mayonnaise, boiled potatoes and other vegetables.',
          priceINR: 170,
          veg: true,
        },
      ],
    },
    {
      title: 'Salads - Non Veg',
      items: [
        {
          name: 'Hawaiian Chicken Salad',
          description: 'A tasty mixture of chicken, pineapple & nuts with whipped cream & cheese.',
          priceINR: 190,
          veg: false,
        },
        {
          name: 'Caesar Salad',
          description:
            'Finely chopped chicken dressed with lemon juice, olive oil, egg mayonnaise, cheese and black pepper.',
          priceINR: 190,
          veg: false,
        },
      ],
    },
    {
      title: 'Starters - Vegetarian',
      items: [
        {
          name: 'Kaju Mushroom',
          description:
            'Kaju mushroom is a delicious dish that has been cooked to perfection using Andhra spices or South Indian spice blends.',
          priceINR: 260,
          veg: true,
        },
        {
          name: 'Andhra Paneer Vepudu',
          description: 'Batter fried cottage cheese tossed with capsicum, onion in Andhra spices.',
          priceINR: 260,
          veg: true,
        },
        {
          name: 'Baby Corn Pepper Fry',
          description: 'Baby corn cooked with black pepper and garlic.',
          priceINR: 210,
          veg: true,
        },
        {
          name: 'Gobi Vepudu',
          description: 'Batter fried gobi tossed with red pepper in Andhra spices.',
          priceINR: 190,
          veg: true,
        },
      ],
    },
    {
      title: 'Starters - Indian & Tandoor (Vegetarian)',
      items: [
        {
          name: 'Paneer Tikka',
          description: 'Paneer marinated with Indian spices with green pepper, onion & roasted in tandoor.',
          priceINR: 260,
          veg: true,
        },
        {
          name: 'Bharwan Paneer Tikka',
          description: 'Indian cheese paneer marinated with yoghurt, turmeric, ginger and spices.',
          priceINR: 260,
          veg: true,
        },
        {
          name: 'Bhatti Ka Paneer',
          description: 'Tandoor cooked cottage cheese with a special marinade.',
          priceINR: 290,
          veg: true,
        },
        {
          name: 'Mushroom & Cheese Kebab',
          description: 'Mushroom infused with cheese and aromatic spices and cooked in tandoor oven.',
          priceINR: 290,
          veg: true,
        },
        {
          name: 'Banjara Baby Corn',
          description: 'Tandoor cooked baby corn with bell peppers and garam masala.',
          priceINR: 199,
          veg: true,
        },
        {
          name: 'Jaware Moti Kebab',
          description: 'Tandoor cooked baby corn with bell peppers and garam masala.',
          priceINR: 220,
          veg: true,
        },
        {
          name: 'Gobi Flame',
          description: 'Fried gobi with onion, curry leaves, green chilli & garlic tossed.',
          priceINR: 199,
          veg: true,
        },
        {
          name: 'Tandoor Pineapple',
          description: 'Pineapple chunks marinated in mild tandoor spices and cooked in tandoor.',
          priceINR: 199,
          veg: true,
        },
      ],
    },
    {
      title: 'Starters - Continental (Vegetarian)',
      items: [
        {
          name: 'Corn Cheese Ball',
          description: 'Cheese corn balls are crunchy cutlets made with potato, corn & cheese served with mayonnaise.',
          priceINR: 230,
          veg: true,
        },
        {
          name: 'Satay Peanut Vegetable',
          description:
            'Oriental vegetables roasted and glazed with peanut butter sauce and combined with herbs and spices.',
          priceINR: 230,
          veg: true,
        },
      ],
    },
    {
      title: 'Starters - Oriental (Vegetarian)',
      items: [
        {
          name: 'Stir Fried Mushroom & Spinach',
          description: 'Mushroom seasoned with salt & pepper, stir fried in butter and sauteed with spinach.',
          priceINR: 260,
          veg: true,
        },
        {
          name: 'Sesame Baby Corn with Satay Sauce',
          description: 'Battered tender corn with sesame seeds deep fried and served with pepper sauce.',
          priceINR: 199,
          veg: true,
        },
        {
          name: 'Manchurian - Paneer / Mushroom',
          description: 'Choice of paneer or mushroom batter fried and tossed with soya sauce.',
          priceINR: 260,
          veg: true,
        },
        {
          name: 'Crackling Spinach & Corn',
          description: 'Spinach whole leaf & American corn batter fried with til seeds.',
          priceINR: 199,
          veg: true,
        },
        {
          name: 'Crispy Fried Vegetable in Chilli Plum Sauce',
          description: 'Vegetables, onion, pepper & your favourites tossed in sweet chilli plum sauce.',
          priceINR: 200,
          veg: true,
        },
        {
          name: 'Garlic Szechwan Corn Fry',
          description: 'Corn kernels tossed with pepper and Chinese spices in Szechwan style and served crispy.',
          priceINR: 230,
          veg: true,
        },
        {
          name: 'Veg Spring Roll',
          description: 'Mixed vegetables chopped & rolled in pancake & fried.',
          priceINR: 230,
          veg: true,
        },
        {
          name: 'Gobi - Manchurian / Chilli / Dragon',
          description: 'Batter fried cauliflower tossed with your choice of sauces & spices.',
          priceINR: 230,
          veg: true,
        },
      ],
    },
    {
      title: 'Starters - Non Vegetarian',
      items: [
        {
          name: 'Telangana Kodi Vepudu',
          description: 'Batter fried chicken chunks tossed with onion and pepper.',
          priceINR: 320,
          veg: false,
        },
        {
          name: 'Keeranur Kozhi Varuval',
          description: 'Boneless chicken marinated with Chettinad spices and deep fried.',
          priceINR: 320,
          veg: false,
        },
        {
          name: 'Nellore Kodi',
          description: 'Deep fried boneless chicken chunks flavoured with ginger and garnished with fried garlic.',
          priceINR: 320,
          veg: false,
        },
        {
          name: 'Mutton Roast',
          description: 'Traditional South Indian style mutton preparation.',
          priceINR: 450,
          veg: false,
        },
      ],
    },
    {
      title: 'Starters - Tandoor (Non Vegetarian)',
      items: [
        {
          name: 'Chicken Tikka',
          description:
            'Succulent pieces of boneless chicken marinated in ginger, garlic and aromatic spices and roasted in a tandoor.',
          priceINR: 320,
          veg: false,
        },
        {
          name: 'Murgh Zarina Kebab',
          description: 'Boneless chicken marinated with hung curd & cooked in tandoor.',
          priceINR: 320,
          veg: false,
        },
        {
          name: 'Murgh Pista Kebab',
          description: 'Boneless chicken flavoured with pistachio & threaded onto a rosemary skewer.',
          priceINR: 320,
          veg: false,
        },
        {
          name: 'Murgh Lazeez Kebab',
          description: 'A tasty kebab made from boneless chicken pieces flavoured with cheese and charcoal grilled.',
          priceINR: 320,
          veg: false,
        },
        {
          name: 'Murgh Kastoori Kebab',
          description: 'Dried fenugreek flavoured boneless chicken with garlic and almonds and charcoal grilled.',
          priceINR: 320,
          veg: false,
        },
        {
          name: 'Tangdi Kebab',
          description: 'Tender chicken legs marinated in black gram exotic spices skewered and charcoal grilled.',
          priceINR: 320,
          veg: false,
        },
        {
          name: 'Tandoori Murgh - Half / Full',
          description: 'Tender chicken leg and breast pieces marinated with tandoori masala and charcoal grilled.',
          priceINR: 349,
          veg: false,
          variants: [
            { label: 'Half', priceINR: 349 },
            { label: 'Full', priceINR: 699 },
          ],
        },
        {
          name: 'Mutton Seekh Kebab',
          description: 'Minced mutton, onions and a blend of spices.',
          priceINR: 450,
          veg: false,
        },
      ],
    },
    {
      title: 'Starters - Oriental (Non Vegetarian)',
      items: [
        {
          name: 'Chicken - Manchurian / Chilli / Dragon',
          description: 'An oriental preparation of chicken with choice of sauces.',
          priceINR: 320,
          veg: false,
        },
        {
          name: 'Drums of Heaven',
          description: 'A succulent preparation of chicken lollipop tossed with Szechwan sauce.',
          priceINR: 320,
          veg: false,
        },
        {
          name: 'Crispy Fried Chicken',
          description: 'Fried shredded chicken in spicy batter & tossed with black pepper sauce.',
          priceINR: 320,
          veg: false,
        },
        {
          name: 'Mongolian Chicken',
          description: 'Tender and juicy Chinese chicken stir fried with scallions and brown sauce.',
          priceINR: 320,
          veg: false,
        },
        {
          name: 'Shredded Chicken Bell Pepper',
          description: 'Fine strips of chicken tossed with shredded capsicum and bell pepper.',
          priceINR: 320,
          veg: false,
        },
      ],
    },
    {
      title: 'North Indian (Vegetarian)',
      items: [
        {
          name: 'Paneer Khurchan',
          description: 'Cubes of cottage cheese cooked in fresh tomato gravy and capsicum.',
          priceINR: 280,
          veg: true,
        },
        {
          name: 'Paneer Butter Masala',
          description:
            'Soft and mellow cottage cheese cubes cooked in spicy and rich gravy of tomato, cashew nuts, milk cream and butter.',
          priceINR: 280,
          veg: true,
        },
        {
          name: 'Paneer Pasanda',
          description: 'Cottage cheese stuffed with vegetable, cheese & cooked in onion base gravy.',
          priceINR: 280,
          veg: true,
        },
        {
          name: 'Kumbh Hara Pyaz',
          description:
            "A vegetarian's delight of mushroom with green onions sauteed with exotic aromatic herbs and spices.",
          priceINR: 260,
          veg: true,
        },
        {
          name: 'Dilpasand Subzi Kofta',
          description:
            'Soft dumplings made of fresh cottage cheese and potatoes, stuffed with dry fruits and simmered in smooth yellow gravy.',
          priceINR: 240,
          veg: true,
        },
        {
          name: 'Kaju Masala',
          description: 'Fried cashew with rich creamy gravy.',
          priceINR: 280,
          veg: true,
        },
        {
          name: 'Methi Malai Mutter',
          description:
            'A delightful blend of dry fenugreek leaves in cashew gravy with soft green peas, finished with cream.',
          priceINR: 260,
          veg: true,
        },
        {
          name: 'Punjabi Aloo Gobi',
          description:
            "Traditional pungent recipe florets of cauliflower cooked with potatoes and chef's special blend of spices.",
          priceINR: 240,
          veg: true,
        },
        {
          name: 'Mutter Palak',
          description: 'A succulent preparation of spinach and green peas flavoured elegantly with Indian spices.',
          priceINR: 240,
          veg: true,
        },
        {
          name: 'Nizami Handi',
          description:
            'Mixed vegetable with mushroom cooked in a richly spiced onion gravy, crowned with ginger juliennes.',
          priceINR: 240,
          veg: true,
        },
        {
          name: 'Masaladar Bhindi Pyaz',
          description: 'A delicious subzi preparation made with a double quantity of onions and ladies finger.',
          priceINR: 240,
          veg: true,
        },
        {
          name: 'Dum Aloo Amritsar',
          description:
            'A delectable vegetarian dish of potatoes with a piquant mixture of tomato and simmered gently in exquisitely spiced gravy.',
          priceINR: 240,
          veg: true,
        },
        {
          name: 'Subzi Begum Bahar',
          description: 'Mixed vegetable & chopped spinach with cashew gravy.',
          priceINR: 240,
          veg: true,
        },
      ],
    },
    {
      title: 'Dal',
      items: [
        {
          name: 'Dal Makhani',
          description:
            'A black and yellow lentil delicacy gently cooked with exotic spices simmered overnight on the tandoor, finished with butter and cream.',
          priceINR: 220,
          veg: true,
        },
        {
          name: 'Dal Panjarangi',
          description: 'Five varieties of dal tadka.',
          priceINR: 220,
          veg: true,
        },
        {
          name: 'Dal Tadka / Dal Palak / Dal Fry',
          description: 'A popular Indian dish made of yellow lentils and tempered with aromatic spices.',
          priceINR: 220,
          veg: true,
        },
      ],
    },
    {
      title: 'Oriental (Vegetarian)',
      items: [
        {
          name: 'Mushroom with Choice of Sauce',
          description: 'Hot chilli / ginger garlic / soya sauce.',
          priceINR: 260,
          veg: true,
        },
        { name: 'Baby Corn with Garlic Sauce', priceINR: 240, veg: true },
        {
          name: 'Veg Balls with Choice of Sauce',
          description: 'Manchurian / hot garlic / Szechwan / sweet & sour sauce.',
          priceINR: 240,
          veg: true,
        },
        {
          name: 'Baby Corn with Choice of Sauce',
          description: 'Hunan / Manchurian / green pepper sauce / garlic sauce.',
          priceINR: 240,
          veg: true,
        },
        {
          name: 'Chinese Vegetables with Choice of Sauce',
          description: 'Sweet & sour / Hong Kong / lemon sauce.',
          priceINR: 240,
          veg: true,
        },
      ],
    },
    {
      title: 'Sizzler - Non Veg Sizzler',
      items: [
        {
          name: 'Shahjahani Sizzler',
          description:
            'Minced chicken boneless hariyali kebab, lassooni, reshmi & pahadi served with rice & gravy.',
          priceINR: 520,
          veg: false,
        },
      ],
    },
    {
      title: 'Sizzler - Veg Sizzler',
      items: [
        {
          name: 'Pasta & Vegetable Sizzler',
          description: 'Penne pasta with tomato sauce served with boiled buttered vegetable with garlic bread.',
          priceINR: 410,
          veg: true,
        },
      ],
    },
    {
      title: 'Non Vegetarian',
      items: [
        {
          name: 'Andhra Kodi Kura',
          description: 'Tender chicken cooked with coconut and cashew gravy in Andhra style.',
          priceINR: 310,
          veg: false,
        },
        {
          name: 'Kodi-Pudina',
          description: 'Chicken chunks cubes marinated with mint.',
          priceINR: 310,
          veg: false,
        },
        {
          name: 'Nellore Mutton Curry',
          description: 'Cubes of tender mutton pieces braised with crushed pepper and shallots.',
          priceINR: 449,
          veg: false,
        },
        {
          name: 'Gongura Mutton Curry',
          description: 'Classical Andhra preparation of lamb chunks with gongura leaves in thick gravy.',
          priceINR: 449,
          veg: false,
        },
      ],
    },
    {
      title: 'North Indian (Non Vegetarian)',
      items: [
        {
          name: 'Anda Champ Masala',
          description: 'Egg omelette with onion gravy cooked in Indian masala and simmered with cream.',
          priceINR: 260,
          veg: false,
        },
        {
          name: 'Murgh Jhalfrezi',
          description:
            'An unusual combination of chicken pieces with finely chopped green pepper, red chilli and flavoured with Indian masala in thick tomato gravy.',
          priceINR: 340,
          veg: false,
        },
        {
          name: 'Murgh Laljawab',
          description: 'Tender pieces of chicken cooked with spinach & cashew gravy.',
          priceINR: 340,
          veg: false,
        },
        {
          name: 'Kadai Chicken',
          description: 'Chicken cooked in red gravy with freshly ground spices and capsicum.',
          priceINR: 340,
          veg: false,
        },
        {
          name: 'Diwani Handi Murgh',
          description: 'Tender pieces of chicken marinated with kadai masala and simmered in thick onion gravy.',
          priceINR: 340,
          veg: false,
        },
        {
          name: 'Murgh Patiyala',
          description: 'Boneless chicken wrapped with egg and served with onion, cashew palak gravy.',
          priceINR: 349,
          veg: false,
        },
        {
          name: 'Murgh Lagan Ki Tangdi',
          description: 'A delicacy of charcoal grilled chicken drumsticks cooked with onion gravy.',
          priceINR: 349,
          veg: false,
        },
        {
          name: 'Mutton Rogan Josh',
          description: "A gourmet's delight - spiced mutton cooked with aromatic Kashmiri spices.",
          priceINR: 460,
          veg: false,
        },
        {
          name: 'Gosht Kalia',
          description: 'Tender pieces of mutton delicacy in a rich, creamy gravy of onion with ginger paste.',
          priceINR: 460,
          veg: false,
        },
        {
          name: 'Mutton Keema Matar',
          description:
            'A savoury mix of minced mutton and peas cooked in a spiced curry. This comforting dish is rich and flavourful.',
          priceINR: 450,
          veg: false,
        },
        {
          name: 'Mutton Keema Ball Masala',
          description: 'Prepared with cooked, minced mutton, spices, shallots and ginger garlic.',
          priceINR: 450,
          veg: false,
        },
        {
          name: 'Crab Sukka',
          description: 'A spicy blend of crab cooked with coconut milk and aromatic spices.',
          priceINR: 450,
          veg: false,
        },
        {
          name: 'Crab Masala',
          description: 'Crab, onion and tomato cooked with Indian spices.',
          priceINR: 450,
          veg: false,
        },
      ],
    },
    {
      title: 'Oriental (Non Vegetarian)',
      items: [
        {
          name: 'Chicken with Hong Kong / Szechwan / Garlic / Chilli Sauce',
          priceINR: 320,
          veg: false,
        },
        { name: 'Chicken Manchurian', priceINR: 320, veg: false },
        {
          name: 'Pepper Wrapped Chicken',
          description: 'Tender pieces of chicken marinated with black pepper wrapped with light soya sauce.',
          priceINR: 320,
          veg: false,
        },
        { name: 'Chicken with Hunan / Lemon Sauce', priceINR: 320, veg: false },
      ],
    },
    {
      title: 'Indian Breads',
      items: [
        { name: 'Roti - Pudina / Methi / Pyaz', priceINR: 50, veg: true },
        { name: 'Naan / Kulcha - Plain', priceINR: 70, veg: true },
        { name: 'Naan / Kulcha - Stuffed / Paneer / Kashmiri / Butter', priceINR: 80, veg: true },
        { name: 'Paratha - Stuffed / Paneer / Masala / Butter', priceINR: 80, veg: true },
        { name: 'Rumali Roti', priceINR: 70, veg: true },
        {
          name: 'Baby Tokri',
          description: 'An assortment of 6 varieties of mini Indian breads.',
          priceINR: 220,
          veg: true,
        },
      ],
    },
    {
      title: 'Rice & Noodles - Vegetarian',
      items: [
        { name: 'Ethnic Rice - Gongura', priceINR: 210, veg: true },
        {
          name: 'Pulao - Cashew / Jeera / Veg',
          description:
            'A colourful choice of garden fresh vegetables, paneer, cashew nut or jeera with select spices cooked with saffron flavoured basmati rice.',
          priceINR: 230,
          veg: true,
        },
        {
          name: 'Pulao - Kashmiri / Saffron',
          description:
            'A mild and fragrant basmati rice delicacy, delicately garnished with dry fruits or saffron with kewra.',
          priceINR: 240,
          veg: true,
        },
        {
          name: 'Dal Khichdi',
          description: 'Basmati rice cooked with yellow lentil and jeera.',
          priceINR: 210,
          veg: true,
        },
        { name: 'Veg Fried Rice - Plain / Szechwan', priceINR: 220, veg: true },
        {
          name: 'Veg Noodles - Hakka / Singapore / Szechwan',
          description: 'Fresh noodles preparation with exotic vegetables and choice of flavours.',
          priceINR: 220,
          veg: true,
        },
        {
          name: 'Nasi Goreng',
          description: 'A fine blend of basmati rice with zucchini and red pepper sauteed with aromatic spices.',
          priceINR: 230,
          veg: true,
        },
        {
          name: 'American Chop Suey - Veg',
          description: 'Crispy noodles topped with sweet & sour vegetables and sauces.',
          priceINR: 240,
          veg: true,
        },
      ],
    },
    {
      title: 'Rice & Noodles - Non Vegetarian',
      items: [
        { name: 'Fried Rice - Egg', priceINR: 230, veg: false },
        { name: 'Fried Rice - Chicken', priceINR: 249, veg: false },
        { name: 'Fried Rice - Mixed', priceINR: 280, veg: false },
        {
          name: 'Mee Goreng',
          description:
            'A fine blend of basmati rice with chopped chicken, zucchini and red pepper sauteed with aromatic spices.',
          priceINR: 280,
          veg: false,
        },
        { name: 'Noodles - Egg', priceINR: 230, veg: false },
        { name: 'Noodles - Chicken', priceINR: 250, veg: false },
        { name: 'Noodles - Mixed', priceINR: 280, veg: false },
        {
          name: 'American Chop Suey - Non Veg',
          description: 'Crispy noodles blended with chicken and your choice of sauces.',
          priceINR: 280,
          veg: false,
        },
      ],
    },
    {
      title: 'Continental / Italian - Vegetarian',
      items: [
        {
          name: 'Baked Spinach Au Gratin',
          description: 'Baked vegetables along with spinach and cream white sauce.',
          priceINR: 320,
          veg: true,
        },
        {
          name: 'Cottage Cheese Steak',
          description: 'Cottage cheese with vegetable in brown sauce.',
          priceINR: 320,
          veg: true,
        },
        {
          name: 'Penne Napolitano',
          description: 'Mixed vegetables in penne and olive oil baked with red sauce.',
          priceINR: 320,
          veg: true,
        },
        {
          name: 'Pasta with Tomatoes & Basil',
          description: 'Penne pasta with tomato paste, capsicum and baked with cheese.',
          priceINR: 320,
          veg: true,
        },
        {
          name: 'Vegetables Shashlik with Butter Rice',
          description: 'Diced vegetables cooked with cottage cheese coated with red pepper and Italian sauce.',
          priceINR: 320,
          veg: true,
        },
      ],
    },
    {
      title: 'Continental / Italian - Non Vegetarian',
      items: [
        {
          name: 'Fusilli Chicken Arrabbiata',
          description: 'Sliced chicken with chopped black olives and fusilli pasta in tomato base.',
          priceINR: 349,
          veg: false,
        },
        {
          name: 'Chicken Steak Royal',
          description: 'Baked vegetables along with spinach and cream white sauce.',
          priceINR: 349,
          veg: false,
        },
        {
          name: 'Chicken a la King',
          description:
            'Diced tender chicken slices cooked in cheese and coated with red pepper and white sauce and served with butter rice.',
          priceINR: 349,
          veg: false,
        },
        {
          name: 'Chicken Stroganoff',
          description:
            'The smoky creamy sauce with chicken, mushroom, paprika, black pepper & served with butter rice.',
          priceINR: 349,
          veg: false,
        },
      ],
    },
    {
      title: 'Dessert',
      items: [
        { name: 'Gulab Jamun (2 Nos)', priceINR: 140, veg: true },
        { name: 'Rasgulla', priceINR: 160, veg: true },
        { name: 'Mini Shahi Falooda', priceINR: 180, veg: true },
        { name: 'Chocolate Sundae', priceINR: 180, veg: true },
        {
          name: 'Exotic Ice Creams',
          description: 'Butterscotch / chocolate / pista.',
          priceINR: 160,
          veg: true,
        },
        { name: 'Fruit Salad with Ice Cream', priceINR: 160, veg: true },
        { name: 'Chocolate Crepe', priceINR: 160, veg: true },
      ],
    },
    {
      title: 'Evening Menu - Vegetarian',
      note: '3.00 PM to 7.00 PM',
      items: [
        { name: 'Grilled Sandwiches - Veg / Cheese', priceINR: 200, veg: true },
        { name: 'French Fries', priceINR: 160, veg: true },
        { name: 'Peanut Masala', priceINR: 180, veg: true },
        { name: 'Paneer Finger', priceINR: 240, veg: true },
        { name: 'Cheese Cherry Pineapple', priceINR: 200, veg: true },
        { name: 'Mini Aloo Bonda (4 Nos)', priceINR: 180, veg: true },
        { name: 'Bajji - Onion / Potato / Capsicum', priceINR: 180, veg: true },
        { name: 'Masala Papad (Roasted / Fried)', priceINR: 150, veg: true },
      ],
    },
    {
      title: 'Evening Menu - Non Vegetarian',
      note: '3.00 PM to 7.00 PM',
      items: [
        {
          name: 'Omelette - Plain / Masala',
          priceINR: 160,
          veg: false,
          variants: [
            { label: 'Plain', priceINR: 160 },
            { label: 'Masala', priceINR: 180 },
          ],
        },
        { name: 'Spanish Omelette', priceINR: 190, veg: false },
        { name: 'Grilled Chicken Sandwich', priceINR: 240, veg: false },
        { name: 'Chicken Pakora', priceINR: 290, veg: false },
        { name: 'Egg Bonda (4 Nos)', priceINR: 199, veg: false },
      ],
    },
    {
      title: 'Evening Menu - Beverages',
      note: '3.00 PM to 7.00 PM',
      items: [
        { name: 'Seasonal Fresh Fruit Juice', priceINR: 180, veg: true },
        { name: 'Milkshakes - Vanilla / Strawberry / Chocolate / Butterscotch', priceINR: 180, veg: true },
        { name: 'Cold Coffee with Ice Cream', priceINR: 180, veg: true },
        { name: 'Lassi - Sweet / Salt', priceINR: 120, veg: true },
        { name: 'Hot Chocolate / Horlicks', priceINR: 120, veg: true },
        { name: 'Coffee / Tea / Milk', priceINR: 60, veg: true },
        { name: 'Fresh Lime Water', priceINR: 120, veg: true },
      ],
    },
  ],
};

export const BAR_MENU: Menu = {
  name: 'Bar Menu',
  note:
    'Gold Coins Club & Resort, No. 45/1, Andapura, Off Huskur Road, Electronic City Phase II, Anekal Taluk, Bengaluru, Karnataka - 560100. ' +
    'The bar menu prints no statement about GST, service charge or service timings.',
  sections: [
    {
      title: 'Cold Beverages',
      items: [
        { name: 'Canned Juice', priceINR: 220 },
        { name: 'Fresh Lime Juice', priceINR: 100 },
        { name: 'Fresh Lime Soda', priceINR: 100 },
        { name: 'Soda (1/2 Ltr)', priceINR: 60 },
        { name: 'Mineral Water (1 Ltr)', priceINR: 40 },
        { name: 'Soft Drinks (600 ml)', priceINR: 120 },
        { name: 'Fresh Seasonal Fruits Juice', priceINR: 200 },
        { name: 'Tonic Water', priceINR: 100 },
        { name: 'Ginger Ale', priceINR: 120 },
      ],
    },
    {
      title: 'Mocktail',
      items: [
        {
          name: 'Virgin Mojito',
          description: 'Mint, lime, sugar syrup, mint syrup & soda.',
          priceINR: 220,
        },
        {
          name: 'Virgin Colada',
          description: 'Coconut cream, pineapple juice.',
          priceINR: 220,
        },
        {
          name: 'Spicy Guava',
          description: 'Guava juice, Tabasco sauce, lime juice, mint leaves & salt.',
          priceINR: 220,
        },
        {
          name: 'Blue Lagoon',
          description: 'Blue curacao syrup, lime, mint & soda.',
          priceINR: 220,
        },
        {
          name: 'Kala Khatta Punch',
          description: 'Mint leaves, lime juice, rock salt, chaat masala & soda.',
          priceINR: 220,
        },
        {
          name: 'Virgin Orange Mojito',
          description: 'Fresh orange, mint, sugar syrup, lime & soda.',
          priceINR: 220,
        },
        {
          name: 'Sunset',
          description: 'Watermelon juice, orange juice, lemon, mint leaves & soda.',
          priceINR: 220,
        },
      ],
    },
    {
      title: 'Imported Beer (330 ml)',
      items: [
        { name: 'Hoegaarden Beer', priceINR: 375, variants: [{ label: '330 ml', priceINR: 375 }] },
        { name: 'Corona Beer', priceINR: 375, variants: [{ label: '330 ml', priceINR: 375 }] },
      ],
    },
    {
      title: 'Domestic Beer (330 ml)',
      items: [
        { name: 'Kingfisher Premium', priceINR: 220, variants: [{ label: '330 ml', priceINR: 220 }] },
        { name: 'Kingfisher Strong', priceINR: 230, variants: [{ label: '330 ml', priceINR: 230 }] },
        { name: 'Kingfisher Ultra', priceINR: 275, variants: [{ label: '330 ml', priceINR: 275 }] },
        { name: 'Budweiser Premium', priceINR: 275, variants: [{ label: '330 ml', priceINR: 275 }] },
        { name: 'Budweiser Magnum', priceINR: 285, variants: [{ label: '330 ml', priceINR: 285 }] },
        { name: 'Bira White', priceINR: 220, variants: [{ label: '330 ml', priceINR: 220 }] },
        { name: 'Carlsberg Smooth', priceINR: 260, variants: [{ label: '330 ml', priceINR: 260 }] },
        { name: 'Carlsberg Elephant', priceINR: 270, variants: [{ label: '330 ml', priceINR: 270 }] },
        { name: 'Tuborg Green', priceINR: 250, variants: [{ label: '330 ml', priceINR: 250 }] },
        { name: 'Tuborg Strong', priceINR: 270, variants: [{ label: '330 ml', priceINR: 270 }] },
      ],
    },
    {
      title: 'Domestic Beer - 500 ml Can',
      items: [
        { name: 'KF Can Premium', priceINR: 310, variants: [{ label: '500 ml can', priceINR: 310 }] },
        { name: 'KF Can Strong', priceINR: 330, variants: [{ label: '500 ml can', priceINR: 330 }] },
        { name: 'Budweiser Premium Can', priceINR: 375, variants: [{ label: '500 ml can', priceINR: 375 }] },
        { name: 'Budweiser Magnum Can', priceINR: 385, variants: [{ label: '500 ml can', priceINR: 385 }] },
        { name: 'Tuborg Can Premium', priceINR: 295, variants: [{ label: '500 ml can', priceINR: 295 }] },
      ],
    },
    {
      title: 'Domestic Beer - 650 ml Can',
      items: [
        { name: 'KF Strong', priceINR: 360, variants: [{ label: '650 ml', priceINR: 360 }] },
        { name: 'KF Ultra Max Premium', priceINR: 430, variants: [{ label: '650 ml', priceINR: 430 }] },
        { name: 'Kingfisher Premium', priceINR: 340, variants: [{ label: '650 ml', priceINR: 340 }] },
        { name: 'Kingfisher Ultra Premium', priceINR: 400, variants: [{ label: '650 ml', priceINR: 400 }] },
        { name: 'Budweiser Premium', priceINR: 395, variants: [{ label: '650 ml', priceINR: 395 }] },
        { name: 'Budweiser Strong', priceINR: 430, variants: [{ label: '650 ml', priceINR: 430 }] },
        { name: 'Bira Boom Strong', priceINR: 350, variants: [{ label: '650 ml', priceINR: 350 }] },
        { name: 'Bira White', priceINR: 330, variants: [{ label: '650 ml', priceINR: 330 }] },
        { name: 'Carlsberg Smooth', priceINR: 350, variants: [{ label: '650 ml', priceINR: 350 }] },
        { name: 'Carlsberg Elephant', priceINR: 390, variants: [{ label: '650 ml', priceINR: 390 }] },
        { name: 'Tuborg Green', priceINR: 340, variants: [{ label: '650 ml', priceINR: 340 }] },
        { name: 'Tuborg Strong', priceINR: 350, variants: [{ label: '650 ml', priceINR: 350 }] },
        { name: 'Heineken', priceINR: 450, variants: [{ label: '650 ml', priceINR: 450 }] },
      ],
    },
    {
      title: 'Bacardi Breezer',
      items: [
        {
          name: 'Breezer',
          description: 'Orange, cranberry, lime.',
          priceINR: 300,
        },
      ],
    },
    {
      title: 'Breezer (275 ml)',
      items: [
        { name: 'Breezer Cranberry', priceINR: 300, variants: [{ label: '275 ml', priceINR: 300 }] },
        { name: 'Breezer Lime', priceINR: 300, variants: [{ label: '275 ml', priceINR: 300 }] },
        { name: 'Breezer Jamaican Passion', priceINR: 300, variants: [{ label: '275 ml', priceINR: 300 }] },
        { name: 'Breezer Blackberry', priceINR: 300, variants: [{ label: '275 ml', priceINR: 300 }] },
        { name: 'Breezer Orange', priceINR: 300, variants: [{ label: '275 ml', priceINR: 300 }] },
        { name: 'Breezer Litchi', priceINR: 300, variants: [{ label: '275 ml', priceINR: 300 }] },
        { name: 'Breezer Strawberry', priceINR: 300, variants: [{ label: '275 ml', priceINR: 300 }] },
        { name: 'Breezer Blueberry', priceINR: 300, variants: [{ label: '275 ml', priceINR: 300 }] },
      ],
    },
    {
      title: 'Bacardi+ (275 ml)',
      items: [
        { name: 'Bacardi Cranberry', priceINR: 295, variants: [{ label: '275 ml', priceINR: 295 }] },
        { name: 'Bacardi Lime', priceINR: 295, variants: [{ label: '275 ml', priceINR: 295 }] },
        { name: 'Bacardi Jamaican Passion', priceINR: 295, variants: [{ label: '275 ml', priceINR: 295 }] },
        { name: 'Bacardi Blackberry', priceINR: 295, variants: [{ label: '275 ml', priceINR: 295 }] },
        { name: 'Bacardi Orange', priceINR: 295, variants: [{ label: '275 ml', priceINR: 295 }] },
        { name: 'Bacardi Litchi', priceINR: 295, variants: [{ label: '275 ml', priceINR: 295 }] },
        { name: 'Bacardi Strawberry', priceINR: 295, variants: [{ label: '275 ml', priceINR: 295 }] },
        { name: 'Bacardi Blueberry', priceINR: 295, variants: [{ label: '275 ml', priceINR: 295 }] },
      ],
    },
    {
      title: 'Cocktail',
      items: [
        {
          name: 'Mojito',
          description: 'White rum, fresh mint, lime juice, sugar, soda.',
          priceINR: 495,
        },
        {
          name: 'Mojito (Orange)',
          description: 'White rum, fresh orange, fresh mint, lime juice, sugar syrup, soda.',
          priceINR: 495,
        },
        {
          name: 'Red Wine Sangria',
          description: 'Red wine, brandy, fresh orange, green apple, sugar syrup, lemon, soda.',
          priceINR: 345,
        },
        {
          name: 'White Wine Sangria',
          description: 'White wine, brandy, orange, apple, lime, sugar syrup, soda.',
          priceINR: 345,
        },
        {
          name: 'Whisky Sour',
          description: 'Whisky, lime juice, sugar syrup, egg white.',
          priceINR: 495,
        },
        {
          name: 'Cosmopolitan',
          description: 'Vodka, lime juice, triple sec, cranberry juice.',
          priceINR: 495,
        },
        {
          name: 'Margarita',
          description: 'Tequila, triple sec, lime juice, salt on the rim.',
          priceINR: 595,
        },
        {
          name: 'Daiquiri',
          description: 'Rum, lime juice, sugar syrup, garnished with a lime wheel.',
          priceINR: 495,
        },
        {
          name: 'Long Island Iced Tea',
          description: 'White rum, vodka, gin, tequila, lime juice, sugar syrup, triple sec, cola for topping.',
          priceINR: 795,
        },
        {
          name: 'Old Fashioned',
          description: 'Whisky, sugar syrup, 2 dashes of Angostura bitters.',
          priceINR: 495,
        },
        {
          name: 'Bloody Mary',
          description: 'Vodka, tomato juice, lemon juice, Tabasco.',
          priceINR: 495,
        },
        {
          name: 'Gold Coins Special',
          description: 'Fresh basil, lime, ginger, sugar syrup, vodka.',
          priceINR: 575,
        },
      ],
    },
    {
      title: 'Regular Scotch (30 ml)',
      items: [
        { name: 'Teachers 50', priceINR: 400, variants: [{ label: '30 ml', priceINR: 400 }] },
        { name: 'Teachers Highland', priceINR: 260, variants: [{ label: '30 ml', priceINR: 260 }] },
        { name: '100 Pipers', priceINR: 260, variants: [{ label: '30 ml', priceINR: 260 }] },
        { name: 'Antiquity Blue', priceINR: 260, variants: [{ label: '30 ml', priceINR: 260 }] },
        { name: 'Black and White', priceINR: 260, variants: [{ label: '30 ml', priceINR: 260 }] },
        { name: 'VAT 69', priceINR: 260, variants: [{ label: '30 ml', priceINR: 260 }] },
        { name: 'Black Dog', priceINR: 260, variants: [{ label: '30 ml', priceINR: 260 }] },
      ],
    },
    {
      title: 'Premium Whisky (30 ml)',
      items: [
        { name: "Blender's Pride", priceINR: 200, variants: [{ label: '30 ml', priceINR: 200 }] },
        { name: 'Signature', priceINR: 200, variants: [{ label: '30 ml', priceINR: 200 }] },
        { name: 'Royal Challenge', priceINR: 175, variants: [{ label: '30 ml', priceINR: 175 }] },
        { name: 'Royal Stag', priceINR: 200, variants: [{ label: '30 ml', priceINR: 200 }] },
      ],
    },
    {
      title: 'Deluxe Scotch (30 ml)',
      items: [
        { name: 'Black Label', priceINR: 600, variants: [{ label: '30 ml', priceINR: 600 }] },
        { name: 'Chivas Regal', priceINR: 675, variants: [{ label: '30 ml', priceINR: 675 }] },
        { name: 'Double Black', priceINR: 675, variants: [{ label: '30 ml', priceINR: 675 }] },
        { name: "Ballantine's", priceINR: 425, variants: [{ label: '30 ml', priceINR: 425 }] },
      ],
    },
    {
      title: 'American Whisky (30 ml)',
      items: [
        { name: "Jack Daniel's", priceINR: 600, variants: [{ label: '30 ml', priceINR: 600 }] },
        { name: 'Jim Beam', priceINR: 400, variants: [{ label: '30 ml', priceINR: 400 }] },
      ],
    },
    {
      title: 'Brandy',
      items: [
        {
          name: 'Mansion House Brandy',
          priceINR: 175,
          variants: [
            { label: '60 ml', priceINR: 350 },
            { label: '30 ml', priceINR: 175 },
          ],
        },
        {
          name: 'Morpheus Brandy',
          priceINR: 250,
          variants: [
            { label: '60 ml', priceINR: 500 },
            { label: '30 ml', priceINR: 250 },
          ],
        },
      ],
    },
    {
      title: 'Rum (30 ml)',
      items: [
        { name: 'Bacardi White Rum', priceINR: 200, variants: [{ label: '30 ml', priceINR: 200 }] },
        { name: 'Old Monk Rum', priceINR: 95, variants: [{ label: '30 ml', priceINR: 95 }] },
      ],
    },
    {
      title: 'Vodka (30 ml)',
      items: [
        { name: 'Absolut Vodka', priceINR: 395, variants: [{ label: '30 ml', priceINR: 395 }] },
        { name: 'Smirnoff Vodka', priceINR: 200, variants: [{ label: '30 ml', priceINR: 200 }] },
        { name: 'Smirnoff Vodka Green Apple', priceINR: 200, variants: [{ label: '30 ml', priceINR: 200 }] },
        { name: 'Smirnoff Vodka Orange', priceINR: 200, variants: [{ label: '30 ml', priceINR: 200 }] },
        { name: 'Romanov Vodka', priceINR: 145, variants: [{ label: '30 ml', priceINR: 145 }] },
        { name: 'Magic Moments', priceINR: 195, variants: [{ label: '30 ml', priceINR: 195 }] },
      ],
    },
    {
      title: 'Gin (30 ml)',
      items: [
        { name: 'Blue Riband', priceINR: 125, variants: [{ label: '30 ml', priceINR: 125 }] },
        { name: 'Bombay Sapphire', priceINR: 425, variants: [{ label: '30 ml', priceINR: 425 }] },
      ],
    },
    {
      title: 'Wine (150 ml)',
      items: [
        { name: 'Sula Red Wine', priceINR: 550, variants: [{ label: '150 ml', priceINR: 550 }] },
        { name: 'Sula White Wine', priceINR: 550, variants: [{ label: '150 ml', priceINR: 550 }] },
        { name: 'Sula Rose Wine', priceINR: 550, variants: [{ label: '150 ml', priceINR: 550 }] },
      ],
    },
    {
      title: 'Shots (30 ml)',
      items: [
        { name: 'Tequila Camino', priceINR: 400, variants: [{ label: '30 ml', priceINR: 400 }] },
        { name: 'Tequila Gold Camino', priceINR: 400, variants: [{ label: '30 ml', priceINR: 400 }] },
        { name: 'Jagermeister', priceINR: 400, variants: [{ label: '30 ml', priceINR: 400 }] },
      ],
    },
  ],
};

export const MENUS: Menu[] = [RESTAURANT_MENU, BAR_MENU];
