# Product Listing Application

This project is a React-based Product Listing Application built as part of an interview task.

The goal of the task was to fetch product data from an API and display it in a clean and responsive card layout, along with search, filtering, and performance optimizations.

---

## Task Requirements Covered

### 1. Fetch Products
- Fetched data from API using useEffect
- Stored data using useState
- Added loading state while fetching data
- Handled API errors properly

### 2. Product Card UI
- Created a reusable ProductCard component
- Each card displays:
  - Product Image  
  - Title  
  - Price  
  - Category  
  - Short Description  

### 3. Layout
- Used Flexbox/Grid for layout
- Responsive design (works on different screen sizes)
- Consistent card styling with spacing and shadow

### 4. Search Feature
- Implemented live search (filter while typing)
- Search works based on product title
- Added debouncing (to improve performance)
- No extra API calls during search

### 5. Category Filter
- Dropdown filter for categories
- Products filter based on selected category
- Works together with search feature

### 6. Performance Optimization
- Used React.memo for ProductCard
- Used useMemo for filtered product list
- Used useCallback where required

---

## Tech Stack

- React.js  
- JavaScript  
- CSS  

---

## How to Run

```bash
npm install
npm start
