# 🥐 The Nilgiri Varkey Co. — E-Commerce Web Application

A modern, high-performance, artisanal bakery e-commerce web platform built with **React 18**, **TypeScript**, **Tailwind CSS**, and **Vite**.

Designed specifically for **The Nilgiri Varkey Co.** (authentic Ooty Wood-Fired Varkey, Heritage Spiced Cakes, and Handcrafted Butter Cookies).

---

## 🎨 Brand Color Palette (Strictly Applied)

| Color Name | Hex Code | Role in Design |
| :--- | :--- | :--- |
| **Dark Brown** | `#3B241C` | Primary brand color, headers, CTAs, luxury dark footer |
| **Cream** | `#F7EBD7` | Soft bakery warmth background & subtle card containers |
| **Golden** | `#C69A55` | Accent highlights, buttons, rating stars, badges |
| **Chocolate** | `#70452F` | Rich secondary tone, headlines, active badges |
| **Warm White** | `#FFF9F0` | Clean readable surfaces, cards, modals |
| **Coffee** | `#A87952` | Subdued text, borders, fine artisan accents |

---

## 🌟 Key Features & Architecture

### 1. 🛍️ Complete E-Commerce Catalog & Filtering
- **6 Handcrafted Categories**:
  - Signature Varkey (*Original Ooty Crispy Varkey, Country Jaggery Varkey, Royal Butter Varkey, Whole Wheat Diet Varkey*)
  - Artisanal Cookies (*Coonoor Melt-in-Mouth Butter Cookies, Dark Chocolate Chunk, Pistachio Saffron*)
  - Heritage Cakes (*Spiced Nilgiri Plum Cake, South Indian Honey Cake, Mocha Brownie Cake*)
  - Tea-Time Rusks (*Crispy Cardamom Nilgiri Rusks*)
  - Festive Hampers (*Grand Nilgiri Heritage Keepsake Gift Box*)
- **Real-Time Search**: Instant search by English name, Tamil name (e.g. *ஊட்டி வர்க்கி*), ingredients, or category.
- **Sorting**: Featured, Price: Low to High, Price: High to Low, Highest Customer Rating.

### 2. 🧺 Slide-Over Cart Drawer
- **Free Express Shipping Progress Meter**: Dynamic calculation (Add ₹X more to unlock Free Delivery).
- **Coupon System**: Working promo codes:
  - `OOTY15` (15% OFF your order)
  - `VARKEY10` (10% OFF)
  - `FREESHIP` (Free express shipping)
- **Item Controls**: Quantity increment/decrement, remove, live subtotal, and tax breakdowns.
- **LocalStorage Sync**: Cart persists across page reloads.

### 3. 🔎 Product Quick View Modal
- Deep inspection modal with high-resolution imagery, baking method tags (*Wood-Fired Nilgiri Clay Oven*), weight tags, ingredient chips, storage instructions, and shelf-life recommendations.
- Instant **"Add to Box"** and **"Order Now"** direct purchase flows.

### 4. 💳 Multi-Step Checkout Modal
- **Step 1: Shipping Destination**:
  - Name, 10-digit mobile number, email, street address.
  - Smart PIN code detection (auto-populates Ooty, Coimbatore, Chennai, Madurai, Bengaluru).
- **Step 2: Payment Options**:
  - Instant UPI (GPay, PhonePe, Paytm with mock QR)
  - Credit & Debit Cards (Visa, MasterCard, RuPay bank-grade encryption)
  - Cash on Delivery (Pay at doorstep)
- Order summary with itemized prices and delivery instructions.

### 5. 🎉 Celebratory Order Confirmation Screen
- Triggers celebratory confetti (`canvas-confetti`) on successful order.
- Generates unique Nilgiri order tracking ID (e.g. `NIL-849201`).
- **4-Stage Oven Tracking Timeline**:
  1. *Order Confirmed*
  2. *Baking in Wood-Fired Clay Oven*
  3. *Airtight Tin Packing with Nilgiri Seal*
  4. *Dispatched via Nilgiri Express Courier*
- Printable receipt modal view.

### 6. ☕ The Nilgiri Tea Ritual ("The 2-Second Dip")
- Interactive guide explaining why genuine 72-layer Ooty Varkey never gets soggy in hot tea.

### 7. 📜 1928 Heritage Story
- The history of Ooty Varkey, Doddabetta spring water, 2,240m altitude fermentation, and eucalyptus firewood clay ovens.

### 8. ⭐ Customer Reviews
- Verified customer testimonials from Chennai, Coimbatore, Bangalore, and Hyderabad with interactive like counters and a submission form.

---

## 🚀 Running the Project

### Start Development Server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production:
```bash
npm run build
```
Optimized assets generated in `dist/`.
