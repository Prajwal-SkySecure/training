# CRUD Endpoints Application

A Node.js and Express application demonstrating complete CRUD (Create, Read, Update, Delete) operations.

## Features

- ✅ **CREATE** - Add new items
- ✅ **READ** - Get all items or a specific item by ID
- ✅ **UPDATE** - Full update (PUT) or partial update (PATCH)
- ✅ **DELETE** - Delete a specific item or all items
- ✅ Request validation
- ✅ Error handling
- ✅ Search and filter capabilities

## Installation

1. Navigate to the project directory:
```bash
cd training/js/curdEndpoints
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the server:
```bash
npm start
```

The server will run on `http://localhost:3000` by default.

## API Endpoints

### Base URL
```
http://localhost:3000
```

### Endpoints

#### 1. **GET /** - API Information
Get information about available endpoints.

**Response:**
```json
{
  "message": "Welcome to CRUD Endpoints API",
  "version": "1.0.0",
  "endpoints": { ... }
}
```

#### 2. **GET /health** - Health Check
Check server status.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "totalItems": 2
}
```

#### 3. **POST /api/items** - Create Item
Create a new item.

**Request Body:**
```json
{
  "name": "New Item",
  "description": "Item description",
  "price": 99.99
}
```

**Response (201):**
```json
{
  "message": "Item created successfully",
  "item": {
    "id": 3,
    "name": "New Item",
    "description": "Item description",
    "price": 99.99,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### 4. **GET /api/items** - Get All Items
Retrieve all items with optional filtering.

**Query Parameters:**
- `search` - Search in name or description
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter

**Example:**
```
GET /api/items?search=laptop&minPrice=100&maxPrice=1000
```

**Response:**
```json
{
  "count": 2,
  "items": [
    {
      "id": 1,
      "name": "Sample Item 1",
      "description": "This is a sample item",
      "price": 29.99
    }
  ]
}
```

#### 5. **GET /api/items/:id** - Get Item by ID
Retrieve a specific item by its ID.

**Response:**
```json
{
  "id": 1,
  "name": "Sample Item 1",
  "description": "This is a sample item",
  "price": 29.99
}
```

#### 6. **PUT /api/items/:id** - Update Entire Item
Replace an entire item (all fields required).

**Request Body:**
```json
{
  "name": "Updated Item",
  "description": "Updated description",
  "price": 149.99
}
```

**Response:**
```json
{
  "message": "Item updated successfully",
  "item": {
    "id": 1,
    "name": "Updated Item",
    "description": "Updated description",
    "price": 149.99,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T01:00:00.000Z"
  }
}
```

#### 7. **PATCH /api/items/:id** - Partially Update Item
Update only specified fields of an item.

**Request Body (partial):**
```json
{
  "price": 199.99
}
```

**Response:**
```json
{
  "message": "Item partially updated successfully",
  "item": {
    "id": 1,
    "name": "Sample Item 1",
    "description": "This is a sample item",
    "price": 199.99,
    "updatedAt": "2024-01-01T01:00:00.000Z"
  }
}
```

#### 8. **DELETE /api/items/:id** - Delete Item
Delete a specific item by ID.

**Response:**
```json
{
  "message": "Item deleted successfully",
  "item": {
    "id": 1,
    "name": "Sample Item 1",
    "description": "This is a sample item",
    "price": 29.99
  }
}
```

#### 9. **DELETE /api/items** - Delete All Items
Delete all items (utility endpoint).

**Response:**
```json
{
  "message": "All items (2) deleted successfully"
}
```

## Example Usage

### Using cURL

**Create an item:**
```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Laptop","description":"Gaming laptop","price":1299.99}'
```

**Get all items:**
```bash
curl http://localhost:3000/api/items
```

**Get item by ID:**
```bash
curl http://localhost:3000/api/items/1
```

**Update item:**
```bash
curl -X PUT http://localhost:3000/api/items/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Laptop","description":"Updated description","price":1499.99}'
```

**Partially update item:**
```bash
curl -X PATCH http://localhost:3000/api/items/1 \
  -H "Content-Type: application/json" \
  -d '{"price":1599.99}'
```

**Delete item:**
```bash
curl -X DELETE http://localhost:3000/api/items/1
```

### Using JavaScript (Fetch API)

```javascript
// Create
fetch('http://localhost:3000/api/items', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'New Item',
    description: 'Description',
    price: 99.99
  })
})
.then(res => res.json())
.then(data => console.log(data));

// Read all
fetch('http://localhost:3000/api/items')
  .then(res => res.json())
  .then(data => console.log(data));

// Read one
fetch('http://localhost:3000/api/items/1')
  .then(res => res.json())
  .then(data => console.log(data));

// Update
fetch('http://localhost:3000/api/items/1', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Updated',
    description: 'Updated desc',
    price: 199.99
  })
})
.then(res => res.json())
.then(data => console.log(data));

// Delete
fetch('http://localhost:3000/api/items/1', {
  method: 'DELETE'
})
.then(res => res.json())
.then(data => console.log(data));
```

## Error Responses

All endpoints return appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

**Error Response Format:**
```json
{
  "error": "Error message description"
}
```

## Notes

- Data is stored in-memory and will be reset when the server restarts
- For production use, integrate with a database (MongoDB, PostgreSQL, etc.)
- All endpoints include proper validation and error handling
- The application uses Express middleware for JSON parsing

## Project Structure

```
curdEndpoints/
├── server.js       # Main server file with all CRUD endpoints
├── package.json    # Dependencies and scripts
└── README.md       # This file
```

