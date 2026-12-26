# Remix of Omani Dates Direct

FASEELA — Complete AI Web Builder Prompt

PROJECT OVERVIEW

Build a luxury interactive 3D e-commerce website called Faseela — an Omani date brand connecting farmers to consumers. The platform sells fresh dates from Omani farms, date food products, date cosmetics and skincare, and biodegradable date-based packaging. All prices are in Omani Rials (OMR). The entire site must be fully bilingual in English and Arabic with proper RTL support.

GLOBAL RULES (Apply to Every Page)

The color palette is deep forest green (#1B4332), warm date-brown (#6B3A2A), gold (#C9A84C), and champagne shimmer (#F5E6C8). Currency is OMR (Omani Rial) on every price shown. The Faseela logo appears in the top-right corner on every screen, tab, and popup. All content, labels, buttons, and popups switch fully between English and Arabic. Arabic activates RTL layout automatically with font: Tajawal (Arabic), Cinzel + Cormorant Garamond (English). All product cards have: product image (fetched from Google Images API using search query provided), product name, short description displayed directly on the card below the product name, ingredients, benefits, price in OMR, and quantity options. Quantity selection appears as a popup when a product is clicked, not on the card itself.

SECTION 1 — LANGUAGE SELECTION POPUP (Loads First, Before Anything)

A full-screen elegant overlay appears before the site loads. The heading reads: "Welcome to Faseela | مرحباً بكم في فصيلة". Two large buttons are shown: 🇬🇧 English and 🇴🇲 العربية. Selecting Arabic switches the entire site to Arabic with RTL layout and Tajawal font. Selecting English proceeds in LTR with Cinzel/Cormorant Garamond fonts.

SECTION 2 — HERO / LANDING PAGE

The background is an autoplay, looped, muted video of Omani date palm farms at golden hour. The animated headline uses a staggered fade-in reveal: "Man's Own Brand Empowered by Tradition, Driven by the Future". A vision statement placeholder sits below the headline (client will provide text).

A 3D Floating Date (Three.js) slowly rotates at the center of the screen. Clicking it reveals a popup with fun facts: a fun fact about the date fruit (e.g. "Dates have been cultivated for over 7,000 years"), a fun fact about the seed (e.g. "One date seed can be ground into skincare powder"), and a fun fact about the palm (e.g. "Every part of a date palm has a use — nothing goes to waste").

A 3D Paper Carry Bag (Three.js model) floats beside the date with a shimmer label reading: "Biodegradable Packaging — Made 100% from Date Seed Powder". A smooth scroll-down arrow appears at the bottom of the hero section.

SECTION 3 — AUTHENTICATION

Landing CTA buttons are: Sign Up | Log In.

Sign Up Flow — Step 1: Two large illustrated cards appear: 🛒 "I am a Buyer" — I want to purchase dates and date products, and 🌾 "I am a Seller" — I am a farmer who wants to sell my dates. Each leads to its own registration form and dashboard (detailed below).

SECTION 4 — BUYER DASHBOARD

Four main tabs appear at the top of the dashboard.

TAB 1 — DATES (From Omani Farms)

An interactive map of Oman (Google Maps API) displays with pins on famous Omani date farms. The following farms are included with real photos of their farms/trees and their GPS coordinates: Al Mudayrib Farm, Sharqiyah — known for Fard and Khasab dates; Nizwa Date Market, Ad Dakhiliyah — famous for Khalas and Naghal dates; Birkat Al Mawz Farms, Al Dakhiliyah — ancient falaj irrigation farms; Al Hamra Heritage Farms, Al Dakhiliyah — historic date cultivation; Suwaiq Farms, Al Batinah — one of Oman's top date-producing regions; Ibra Date Farms, Sharqiyah — known for soft, premium varieties; Rustaq Farms, Al Batinah — known for Mabsali and Khasab dates.

Clicking a farm pin opens a Farm Detail Card showing: farm name and region, photo of the farm and date trees, Google Maps location embedded, types of dates available (with real photos of each date variety), and a "Buy from this Farm" button.

On clicking "Buy from this Farm" — Multi-step popup:

Step 1 — Choose Flavour (innovative date flavours with colored date icon for each): 🟢 Kunafa Pistachio, 🟡 Biscoff Caramel, 🔴 Saffron Rose, ⚫ Dark Chocolate Sea Salt, 🟢 Matcha White Chocolate, 🟠 Cardamom Caramel, 🔴 Mango Chili Tajin, 🫐 Blueberry Cheesecake, 🫐 Blueberry Lavender, and 🌰 Classic (No Flavour).

Step 2 — Choose Packaging (illustrated options with images): Palm Leaf Basket, Earthen Clay Pot, Faseela Biodegradable Paper Box.

Step 3 — Enter Weight & Live Price: A text field labelled "Weight in kg" with a live calculator: as user types kg → shows real-time OMR total based on seller's price per kg. Display shows: "Estimated Total: X.XXX OMR".

Step 4 — Payment (see Payment Section below).

TAB 2 — DATE PRODUCTS

IMPORTANT DISPLAY RULE: Every product card must display the following information visibly on the card itself (not only in the popup): product image at the top, product name in bold, and the product description (the short descriptive sentence) displayed directly below the product name on the card. Benefits and full ingredients appear inside the click popup along with quantity selection and payment.

Display product cards in a grid. Each card shows: product image (fetched from Google Images API using query below), product name, description shown on the card below the name, key benefits, starting price in OMR, and on click → popup with quantity selection + payment.

🍫 Date Chocolates

Description: Omani dates dipped in premium dark or milk chocolate — antioxidant-rich indulgence with no refined sugar.

Made from: Omani dates, premium dark or milk chocolate. Starting at 2.500 OMR. Image search query: "date chocolate box".

🍪 Date Biscuits

Description: Wholesome biscuits made from dates, oats, and whole wheat — a fibre-rich snack perfect with tea or coffee.

Made from: Dates, oats, whole wheat. Starting at 1.500 OMR. Image search query: "date biscuits cookies".

🎂 Date Cake

Description: A moist, naturally sweetened cake with a rich caramel-like flavour — no refined sugar, high in fibre.

Made from: Date paste, whole wheat flour, natural spices. Starting at 2.000 OMR. Image search query: "date cake homemade".

💪 Date Protein Bars

Description: High-protein, naturally sweetened energy bars made with nuts and seeds — ideal for pre/post-workout fuel.

Made from: Date paste, almonds, cashews, walnuts, seeds, protein powder. Starting at 1.800 OMR. Image search query: "date protein bar natural".

🟤 Date Energy Balls

Description: Gluten-free, vegan, refined-sugar-free bites made from Medjool dates, oats, and cacao — instant energy boost.

Made from: Medjool dates, rolled oats, coconut flakes, cacao, cashews. Starting at 1.500 OMR. Image search query: "date energy balls snack".

🥣 Date Granola Bars

Description: Naturally sweet, fibre-rich, and crunchy bars bound with date syrup — a wholesome breakfast or snack.

Made from: Dates, oats, mixed nuts, seeds, date syrup. Starting at 1.200 OMR. Image search query: "date granola bar healthy".

🍮 Date Caramel

Description: A 3-ingredient vegan caramel dip made from Medjool dates — refined-sugar-free and rich in potassium.

Made from: Medjool dates, coconut milk, vanilla. Starting at 1.500 OMR. Image search query: "date caramel sauce jar".

🍩 Date Bark

Description: Viral no-bake snack — whole Medjool dates filled with nut butter and dipped in dark chocolate, protein-rich and indulgent.

Made from: Medjool dates, peanut or almond butter, dark chocolate. Starting at 2.000 OMR. Image search query: "date bark chocolate peanut butter".

🧁 Date Muffins

Description: Moist, soft, naturally sweetened muffins with orange zest — free from refined sugar and high in dietary fibre.

Made from: Dates, oats, almond flour, orange zest. Starting at 1.800 OMR. Image search query: "date muffins healthy baked".

🍵 Date Powder

Description: 100% dried ground dates — a natural sweetener and energy booster that is rich in iron.

Made from: 100% dried ground dates. Starting at 1.500 OMR. Image search query: "date powder bag product".

🍬 Date Sugar

Description: Whole-food granulated sugar made from dehydrated ground dates — a 1:1 natural substitute for refined sugar, rich in minerals and fibre.

Made from: 100% dehydrated ground dates. Starting at 1.800 OMR. Image search query: "date sugar granulated natural sweetener".

☕ Date Coffee

Description: A smooth, caffeine-free coffee alternative made from roasted date seeds — earthy, rich, and naturally energising.

Made from: Roasted date seeds. Starting at 2.000 OMR. Image search query: "date seed coffee".

🍯 Date Syrup

Description: Pure date extract syrup — a natural sugar substitute that is rich in potassium and perfect for drizzling or baking.

Made from: Pure date extract. Starting at 1.800 OMR. Image search query: "date syrup bottle".

🫙 Date Paste

Description: Smooth blended whole dates — an energy-dense baking ingredient and healthy sweetener substitute.

Made from: Blended whole dates. Starting at 1.200 OMR. Image search query: "date paste tub".

🍦 Date Ice Cream

Description: A unique naturally flavoured frozen dessert made from date syrup and cream — no artificial sweeteners.

Made from: Date syrup, cream. Starting at 1.800 OMR. Image search query: "date ice cream scoop".

🥤 Date Smoothie Mix

Description: A ready-to-blend smoothie pack with cardamom — naturally sweet, dairy-free, and rich in antioxidants.

Made from: Date powder, almond milk base, cardamom. Starting at 1.500 OMR. Image search query: "date smoothie mix powder pack".

🍫 Date Brownies

Description: Fudgy, gluten-free, refined-sugar-free brownies made from dates, cacao, and walnuts — dense with nutrients.

Made from: Dates, cacao powder, almond flour, walnuts. Starting at 2.000 OMR. Image search query: "date brownies chocolate fudgy".

🥜 Date-Coated Cashews

Description: Premium cashews glazed in rich date syrup — a naturally sweet, crunchy, protein-packed snack with no refined sugar.

Made from: Cashews, date syrup, sea salt. Starting at 2.200 OMR. Image search query: "date syrup coated cashews glazed nuts".

🥜 Date-Coated Almonds

Description: Whole almonds coated in date syrup and a hint of cinnamon — a wholesome, antioxidant-rich crunchy treat.

Made from: Almonds, date syrup, cinnamon. Starting at 2.000 OMR. Image search query: "date syrup glazed almonds coated nuts".

🌰 Date-Coated Pecans

Description: Buttery pecans enrobed in date syrup caramel — indulgent, naturally sweetened, and rich in healthy fats.

Made from: Pecans, date syrup, vanilla. Starting at 2.500 OMR. Image search query: "date caramel glazed pecans".

🌰 Date-Coated Hazelnuts

Description: Crispy hazelnuts wrapped in a date syrup shell — a naturally sweet snack reminiscent of praline, with no refined sugar.

Made from: Hazelnuts, date syrup, sea salt. Starting at 2.300 OMR. Image search query: "date glazed hazelnuts coated".

🥜 Date-Coated Peanuts

Description: Crunchy peanuts coated in date syrup — an affordable, high-protein naturally sweetened snack for everyday munching.

Made from: Peanuts, date syrup, sea salt. Starting at 1.500 OMR. Image search query: "date syrup coated peanuts glazed".

🍿 Date Syrup Popcorn

Description: Light, airy popcorn drizzled and tossed in warm date syrup — a natural caramel popcorn alternative that is vegan and refined-sugar-free.

Made from: Popcorn kernels, date syrup, sea salt, coconut oil. Starting at 1.200 OMR. Image search query: "date syrup caramel popcorn natural".

TAB 3 — SKINCARE PRODUCTS

Skincare Products: Date Seed Face Serum is made from cold-pressed date seed oil, Vitamin E, and polyphenols. It is anti-aging, firms skin, and reduces dark spots. It starts at 5.500 OMR, comes in liquid form (100/250/500ml), and has image search query "date seed face serum bottle skincare". Date Seed Sunscreen SPF is made from date seed oil and antioxidant shield ingredients, with an image search query "date seed sunscreen SPF bottle". Date Seed Face Mask is made from date seed oil, clay, and date extract. It provides deep hydration, pore cleansing, and anti-inflammatory benefits, starting at 3.500 OMR in solid form (250g/500g/1kg), with image search query "date seed face mask skincare".

Hair Care Products: Pure Date Seed Oil (Raw) is made from cold-pressed date seeds. It moisturises skin, heals scars, and serves as a massage oil, starting at 6.500 OMR in liquid form (100/250/500ml), with image search query "cold pressed date seed oil bottle". Date Seed Soap Bar is made from date seed powder, date extract, natural glycerin. It is antibacterial, moisturising, and fights acne, starting at 2.000 OMR in solid form (250g/500g/1kg), with image search query "date seed natural soap bar handmade".

Quantity Popup — Liquid products (serum, oil, syrup, coffee):

100 ml — [base price]

250 ml — [2× price]

500 ml — [3.5× price]

Quantity Popup — Solid products (scrub, cream, powder, soap, mask):

250g — [base price]

500g — [1.8× price]

1 kg — [3× price]

TAB 4 — OUR PACKAGING

Display packaging product cards with images. Each card shows: Product, Description displayed on the card below the product name, Starting Price (OMR), and Image Search Query.

SECTION 5 — PAYMENT FLOW (Universal — All Products)

On any purchase, a payment popup appears showing: product name + quantity/weight selected, live OMR total (bold, large), and payment method selection (radio buttons with icons): Credit / Debit Card, and Mobile Number Payment (OmanNet / local gateway).

SECTION 6 — SELLER DASHBOARD

The seller registration form includes: Full Name, Phone Number, Email, Farm Selection — a searchable dropdown of all registered Omani date farms (populated list). If farm not found → "Add New Farm" option. On selecting a farm → Google Maps auto-loads and displays the farm location on screen with a pin. Types of dates available are listed along with real photos of each date variety.

SECTION 7 — GOOGLE IMAGES API INTEGRATION

Use the Google Custom Search API to fetch a real product image dynamically using the search query listed per product:

javascriptconst fetchProductImage = async (searchQuery) => {

  const res = await fetch(

    `https://www.googleapis.com/customsearch/v1?q=${encodeURIComponent(searchQuery)}`

  );

  const data = await res.json();

  return data.items?.[0]?.link || '/assets/fallback-faseela.png';

};

FINAL NOTE

Footer: Logo, tagline, social links, Arabic/English toggle, copyright. A final CTA section before the footer is also included.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://faseelagulf.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5522ecc7-ebee-4c71-837b-e7bd5dca6ed7).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
