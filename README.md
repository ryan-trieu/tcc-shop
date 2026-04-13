# Take Care Culture — Shop Page

A custom shop page for Take Care Culture, built with Next.js and Stripe.
Designed to be linked from the main Strikingly website.

---

## How It Works

1. Customers browse products on this page
2. They add items to their cart (size + color)
3. At checkout, they're redirected to Stripe's secure payment page
4. Stripe collects payment and shipping address
5. You receive the order details in your Stripe dashboard
6. You manually place the order on Tapstitch with the customer's info

---

## Quick Start (Local Development)

### Prerequisites
- **Node.js** 18+ installed ([download here](https://nodejs.org/))
- A **Stripe account** ([sign up free](https://dashboard.stripe.com/register))

### Step 1: Install dependencies

```bash
cd tcc-shop
npm install
```

### Step 2: Set up environment variables

```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in your Stripe keys:
- Go to https://dashboard.stripe.com/test/apikeys
- Copy your **Secret key** → `STRIPE_SECRET_KEY`
- Copy your **Publishable key** → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`

> ⚠️ Use the **test** keys while developing. Switch to **live** keys when ready to accept real payments.

### Step 3: Run the dev server

```bash
npm run dev
```

Open http://localhost:3000 — you should see the shop!

### Step 4: Test a purchase

Stripe provides test card numbers:
- **Card:** 4242 4242 4242 4242
- **Expiry:** any future date
- **CVC:** any 3 digits

---

## Deploy to Vercel (Free)

### Step 1: Push to GitHub

Create a new GitHub repo and push the project:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/tcc-shop.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to https://vercel.com and sign in with GitHub
2. Click "Add New Project"
3. Import your `tcc-shop` repo
4. Before deploying, add your **Environment Variables**:
   - `STRIPE_SECRET_KEY` → your live Stripe secret key
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` → your live publishable key
   - `NEXT_PUBLIC_SITE_URL` → your Vercel URL (e.g., `https://tcc-shop.vercel.app`)
5. Click "Deploy"

Your shop will be live at something like `https://tcc-shop.vercel.app`.

### Step 3: Link from Strikingly

In the Strikingly editor:
1. Go to the site navigation/header settings
2. Add a new navigation link
3. Set the label to "Shop"
4. Set the URL to your Vercel deployment URL
5. Save and publish

---

## Customizing Products

Edit the file `lib/products.js` to change products:

```js
{
  id: "your-product-id",       // unique ID (used by Stripe checkout)
  name: "Product Name",        // display name
  category: "T-shirts",        // category label
  price: 35.00,                // price in USD
  description: "...",          // product description
  sizes: ["S", "M", "L"],     // available sizes
  colors: ["Black", "White"],  // available colors
  image: "/images/photo.jpg",  // product image (put in /public/images/)
}
```

### Adding product images

1. Create a `/public/images/` folder
2. Drop your product photos in there (JPG or PNG)
3. Update the `image` field in `lib/products.js` to point to each file
   - Example: `image: "/images/tcc-classic-tee.jpg"`
4. Redeploy

---

## Switching from Test to Live (Going Live Checklist)

- [ ] Create products on Tapstitch with matching designs
- [ ] Add real product photos to `/public/images/`
- [ ] Update product names, descriptions, and prices in `lib/products.js`
- [ ] Replace test Stripe keys with live keys in Vercel environment variables
- [ ] Update `NEXT_PUBLIC_SITE_URL` to your final URL
- [ ] Set up Stripe email notifications so you know when orders come in
- [ ] Add the Shop link to the Strikingly navigation
- [ ] Test a real purchase with a small amount

---

## Handling Orders (Daily Workflow)

1. **Check Stripe Dashboard** → https://dashboard.stripe.com/payments
   - You'll see each payment with the customer's shipping address
2. **Go to Tapstitch** → Log in and place the order manually
   - Select the product, upload the design, enter the customer's shipping address
3. **Mark as fulfilled** in Stripe (optional, for your own tracking)

> 💡 Tip: Turn on Stripe email notifications so you get an email every time
> someone places an order. Go to Dashboard → Settings → Emails.

---

## Project Structure

```
tcc-shop/
├── app/
│   ├── layout.js              # HTML wrapper + metadata
│   ├── page.js                # Main shop page (products, cart, checkout)
│   ├── api/
│   │   └── checkout/
│   │       └── route.js       # Stripe Checkout Session API
│   └── success/
│       └── page.js            # Order confirmation page
├── lib/
│   └── products.js            # Product catalog (edit this to change products)
├── public/
│   └── images/                # Put product photos here
├── .env.local.example         # Environment variable template
├── next.config.js
├── package.json
└── README.md
```

---

## Costs

- **Hosting (Vercel):** Free
- **Stripe:** 2.9% + 30¢ per transaction (no monthly fee)
- **Strikingly:** Whatever plan the site is already on
- **Tapstitch:** Production cost per item (paid when you place each order)

No monthly fees. You only pay when you make a sale.
