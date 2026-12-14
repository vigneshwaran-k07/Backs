# PROJECT_STRUCTURE.md

> **For Claude / any AI assistant:** When the user says "read the full folder", read THIS file first. It describes the purpose, architecture, folder layout, data flow and known gotchas, so you do not need to scan every file. Keep this file updated whenever files are added, removed or their role changes.

---

## 1. Purpose

**West Coast Bakery** (Upper Bazar; famous for traditional sweet & salted Varkey) — a front-end-only e-commerce storefront for an Ooty (Nilgiris) heritage bakery (est. 1928). It sells Varkey (crispy layered biscuit), cookies, cakes, rusks and gift hampers.

- Learning / demo project: **no backend, no real payments**. Orders and payments are mocked.
- Only persistence: cart in `localStorage` (key `nilgiri_varkey_cart`).

## 2. Tech Stack

| Area | Tool |
| :-- | :-- |
| UI | React 18 + TypeScript |
| Build | Vite 6 (dev server port 3000) |
| Styling | Tailwind CSS 3 (+ custom CSS in `src/index.css`) |
| Routing | react-router-dom 7 (`BrowserRouter`) |
| Icons | lucide-react |
| Effects | canvas-confetti (order success) |
| Utils | clsx, tailwind-merge |

Scripts: `npm run dev`, `npm run build` (`tsc && vite build`), `npm run preview`.

## 3. Brand Palette (use these hex codes, don't invent new ones)

| Name | Hex | Use |
| :-- | :-- | :-- |
| Dark Brown | `#3B241C` | Primary, CTAs, footer |
| Cream | `#F7EBD7` | Page background |
| Golden | `#C69A55` | Accents, badges |
| Chocolate | `#70452F` | Secondary text/headlines |
| Warm White | `#FFF9F0` | Cards, navbar, modals |
| Coffee | `#A87952` | Muted text, borders |

Fonts: Playfair Display (serif headings), Plus Jakarta Sans (body).

## 4. Folder Structure

```
Learning E com/
├── index.html              # Entry HTML, Google Fonts, #root
├── package.json            # Deps & scripts
├── vite.config.ts          # Vite + React plugin, port 3000
├── tailwind.config.js      # Brand colors, fonts, shadows (warm, warm-lg, golden)
├── postcss.config.js
├── tsconfig.json / tsconfig.node.json
├── README.md               # Marketing-style feature overview
├── PROJECT_STRUCTURE.md    # (this file)
└── src/
    ├── main.tsx            # ReactDOM root, imports index.css, renders <App/>
    ├── App.tsx             # Provider tree, AppShell layout, routes, HomePage
    ├── index.css           # Tailwind layers, scrollbars, marquee/float/glow animations
    ├── config/business.ts  # Brand name, address, phone, tagline (single source of truth)
    ├── types/index.ts      # Product, CartItem, ShippingDetails, Order, PaymentMethod, ProductCategory
    ├── data/products.ts    # CATEGORIES + PRODUCTS (static catalog, Unsplash images)
    ├── context/
    │   ├── CartContext.tsx # Cart state, coupons, totals, UI flags (cart open etc.)
    │   └── ToastContext.tsx# showToast(title, {description, type})
    ├── components/         # Storefront components (see section 6)
    │   └── form/           # Reusable react-hook-form controls (section 10)
    └── admin/              # Admin console at /admin (section 11)
```

## 5. App Architecture (`src/App.tsx`)

Provider nesting: `BrowserRouter > ToastProvider > CartProvider > AppShell`.

`AppShell` layout (top to bottom): `AnnouncementBar` → `Navbar` (sticky) → `<main><Routes/></main>` → `Footer` → `CartDrawer` (overlay).

| Route | Component |
| :-- | :-- |
| `/` | `HomePage` (defined inside App.tsx) |
| `/product/:productId` | `ProductDetailPage` |
| `/checkout` | `CheckoutPage` |
| `/order-success/:orderId` | `OrderSuccessPage` |
| `*` | redirect to `/` |

`HomePage` sections (anchor ids): Hero → TrustBadges → `#products` (CategoryFilter + sort `CustomDropdown` + `ProductCard` grid) → `#tea-pairing` (ChaiPairingSection) → `#story` (HeritageStory) → `#reviews` (ReviewsSection).

Navbar links call `onNavigateSection(id)`; if not on `/`, it navigates home first then scrolls.

## 6. Components (`src/components/`)

| File | Role |
| :-- | :-- |
| AnnouncementBar | Top promo strip; marquee on mobile, static on desktop. Scrolls away (not sticky). |
| Navbar | **Sticky header** (`sticky top-0 z-40`), logo, nav links, cart button + count badge, mobile menu |
| Hero | Landing banner with CTAs to products/story |
| TrustBadges | 4 trust feature tiles |
| CategoryFilter | Horizontal category pills |
| CustomDropdown | Reusable styled select (used for sorting) |
| ProductCard | Grid card, add-to-cart, opens detail page |
| ProductDetailPage | Full product page (tabs, ingredients, add to cart) |
| CartDrawer | Slide-over cart, free-shipping meter, coupon input |
| CheckoutPage | Active multi-step checkout (shipping → payment) |
| OrderSuccessPage | Confetti, tracking timeline, receipt |
| ChaiPairingSection / HeritageStory / ReviewsSection | Content sections on home |
| Footer | Dark brand footer |
| **CheckoutModal, OrderConfirmationModal, ProductQuickViewModal** | **Legacy, currently NOT imported by App.tsx** (replaced by the page versions). Safe to delete or revive. |

## 7. State & Business Rules (`CartContext`)

- Free shipping at subtotal **>= ₹599**; otherwise flat **₹50**.
- Coupons (hard-coded): `OOTY15` (15% off), `VARKEY10` (10% off), `FREESHIP` (free shipping).
- `total = max(0, subtotal - discount + shipping)`.
- Exposes: `items, addToCart, removeFromCart, updateQuantity, clearCart, totalItemsCount, subtotal, discount, shipping, total, applyCoupon, removeCoupon, isCartOpen/setIsCartOpen`, plus legacy modal flags (`isCheckoutOpen`, `quickViewProduct`, `lastCompletedOrder`).

## 8. Known Gotchas / Decisions

1. **Sticky header + overflow:** `overflow-x: hidden` on `html`, `body`, `#root` or any ancestor of the header silently breaks `position: sticky`. The project uses `overflow-x: clip` instead (in `src/index.css` and `AppShell`/`<main>` in `App.tsx`). Never switch back to `hidden`.
2. `html { scroll-padding-top: 6rem }` keeps anchored sections from hiding under the sticky navbar.
3. README mentions "Real-Time Search" but search was **removed** from the Navbar; only category filter + sort exist.
4. README says 6 categories / 12 products; verify against `CATEGORIES` in `data/products.ts` (counts there are hard-coded).
5. Product images are remote Unsplash URLs (need internet).
6. Order IDs, payments and delivery tracking are simulated.

## 9. Update Log

- Navbar made reliably fixed on scroll (replaced `overflow-x-hidden` with `overflow-x-clip`; added scroll-padding).

## 10. Reusable Form Components (`src/components/form/`)

All take `control` + `name` from **react-hook-form** (`useForm` / `useController`), so they are fully typed and reusable in any form.

| Component | Notes |
| :-- | :-- |
| `TextField` | `type`: text, email, url, tel, **number**. Props: `required`, `autoFocus`, `minLength`, `maxLength`, `min`, `max`, `prefix`, `suffix`, `hint`, `validate`. |
| `TextAreaField` | Same validation props + live character counter. |
| `SelectField` | Native select, required validation. |
| `ToggleField` | Boolean switch. |
| `TagInputField` | `string[]` chips (Enter/comma adds), `minTags/maxTags/maxTagLength`. |
| `FileUploadField` | Drag & drop / click image upload: type + size validation (`accept`, `maxSizeMB`), auto-downscale (`maxDimension`), progress, preview, replace/remove. Value is a string (data URL, or existing URL when editing) — swap to a real upload API later. |
| `FieldShell` | Shared label / error / hint / counter layout. |

**Number rules (`type="number"`)**: letters, `-`, `+`, `e` are blocked on keypress and stripped on paste; `0` rejected unless `allowZero`; negatives impossible; decimals only with `allowDecimal` (max 2 places). Values stay strings in the form and are converted in `admin/utils/productForm.ts` (`formToProduct`).
Validation mode is `onTouched`; the first invalid field is focused on submit.

## 11. Admin Console (`src/admin/`) — static UI

Routes (outside the storefront shell): `/admin` (dashboard), `/admin/products`, `/admin/products/new`, `/admin/products/:id/edit`, `/admin/orders`.

- `context/AdminContext.tsx` — in-memory products (seeded from `PRODUCTS`) and orders (seeded from `data/mockOrders.ts`). **Resets on refresh; storefront does not read from it yet.** Replace with API calls later.
- `components/AdminLayout.tsx` (sidebar + mobile drawer), `components/ui.tsx` (PageHeader, Card, Button, Modal, StatusBadge).
- `pages/ProductFormPage.tsx` — one form for create + edit, every `Product` field editable, live preview card.
- `pages/OrdersPage.tsx` — filter, inline status change, detail modal with clickable tracking timeline.
- No login/auth yet.
