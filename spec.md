# My Product Store

## Current State
A static product store with:
- Hero section (hardcoded text/image)
- ProductsSection with backend products falling back to 6 hardcoded sample products
- CategoryStrip with 3 hardcoded categories
- Backend with addProduct, updateProduct, deleteProduct, getAllProducts, seedProducts APIs

## Requested Changes (Diff)

### Add
- Admin panel accessible via a floating "Edit" button or /admin route
- Admin can edit hero: title, subtitle, tagline, button labels
- Admin can add/edit/delete products (name, description, price, imageUrl)
- Admin can edit category names and labels
- Changes to products persist to backend; hero and category changes persist in localStorage
- When products section is empty, seed sample products to backend on first admin action

### Modify
- Hero reads from editable state (localStorage) so admin changes show on the page
- CategoryStrip reads from editable state (localStorage)
- ProductsSection: after admin saves a product, refetch from backend

### Remove
- Nothing removed

## Implementation Plan
1. Create AdminPanel component with tabs: Hero, Products, Categories
2. Store hero content and categories in localStorage with useState + useEffect sync
3. Pass hero/category data down as props from App
4. Use backend APIs for product CRUD (addProduct, updateProduct, deleteProduct, getAllProducts)
5. Add floating "Edit Site" button visible always (or gated behind a simple toggle)
6. Admin panel opens as a side sheet or modal
