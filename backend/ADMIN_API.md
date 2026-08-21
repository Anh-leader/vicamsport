# Admin API

Authenticate with the seeded admin account and send the returned JWT as:

`Authorization: Bearer <token>`

## Products

- `GET /api/products`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

## Orders

- `GET /api/orders`
- `PATCH /api/orders/:id/status`

Example product body:

```json
{
  "name": "VICAM Oversized Tee",
  "slug": "vicam-oversized-tee",
  "description": "Oversized everyday tee.",
  "price": 399000,
  "category": "ÁO",
  "imageUrl": "https://example.com/product.jpg",
  "sizes": ["S", "M", "L", "XL"],
  "stock": 100,
  "isNew": true,
  "isFeatured": false
}
```
