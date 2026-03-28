# Appscrip-task-Madhu

A fully functional, responsive **Product Listing Page (PLP)** built with React.js as part of the Appscrip Frontend Assignment.

---

## ✨ Features

- **Product Listing** — fetched live from FakeStore API
- **Search** — real-time filtering by product name or category
- **Sidebar Filters** — category checkboxes, price range slider, star rating filter
- **Sort** — by Featured, Price (Low→High / High→Low), Rating, Name A–Z
- **Grid / List View** — toggle between layout modes
- **Pagination** — 8 products per page
- **Wishlist** — heart toggle on each product card
- **Active Filter Tags** — with individual remove buttons and Clear All
- **Loading Skeleton** — animated placeholder while fetching
- **Responsive Design** — works on Desktop, Tablet, and Mobile
- **SEO Optimized** — semantic HTML, meta tags, schema.org JSON-LD, alt text, ARIA labels

---

## 🗂 Project Structure

```
Appscrip-task-Madhu/
├── public/
│   └── index.html              # SEO meta tags, JSON-LD structured data
├── src/
│   ├── components/
│   │   ├── Header.js           # Logo, search bar, nav tabs, cart icon
│   │   ├── Filters.js          # Sidebar: category, price range, rating
│   │   ├── ProductCard.js      # Individual product card with wishlist
│   │   ├── ProductGrid.js      # Product grid/list layout + pagination
│   │   └── Footer.js           # Footer with links
│   ├── App.js                  # Root component — state & filter logic
│   ├── App.css                 # All styles (CSS variables, responsive)
│   └── index.js                # React entry point
├── .gitignore
├── package.json
└── README.md
```

---

## 🛠 Setup & Run

### Prerequisites
- Node.js v14+
- npm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/kandhukurimadhu/Appscrip-task-Madhu.git

# 2. Navigate into the project folder
cd Appscrip-task-Madhu

# 3. Install dependencies
npm install

# 4. Start the development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔗 Tech Stack

| Technology | Usage |
|---|---|
| React 18 | UI framework (Create React App) |
| Pure CSS | Styling — no Bootstrap or Tailwind |
| FakeStore API | Mock product data |
| CSS Grid & Flexbox | Responsive layout |

---

## 📱 Responsive Breakpoints

| Screen Size | Columns |
|---|---|
| Desktop (> 1200px) | 4 columns |
| Laptop (900–1200px) | 3 columns |
| Tablet (600–900px) | 2 columns |
| Mobile (< 600px) | 2 columns |
| Small Mobile (< 380px) | 1 column |

---

## ♿ Accessibility

- Semantic HTML tags: `<header>`, `<main>`, `<footer>`, `<nav>`, `<aside>`, `<article>`
- ARIA labels on all interactive elements
- Keyboard navigation support (`Tab`, `Enter`)
- Screen reader-friendly structure

---

## 🔍 SEO

- `<title>` and `<meta name="description">`
- Open Graph meta tags
- `schema.org` JSON-LD for `CollectionPage` and `Product`
- Descriptive `alt` text on all product images
- Semantic heading hierarchy (`h1` → `h2`)
