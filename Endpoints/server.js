const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Middleware to trim trailing spaces from URLs
app.use((req, res, next) => {
  // Trim trailing spaces from the path
  const originalPath = req.path;
  const trimmedPath = originalPath.trimEnd();
  
  if (originalPath !== trimmedPath) {
    // Reconstruct the URL with trimmed path
    const queryString = req.url.includes('?') ? req.url.substring(originalPath.length) : '';
    req.url = trimmedPath + queryString;
    req.path = trimmedPath;
  }
  next();
});

// In-memory data store (in production, use a database)
let items = [
  { id: 1, name: 'Sample Item 1', description: 'This is a sample item', price: 29.99 },
  { id: 2, name: 'Sample Item 2', description: 'Another sample item', price: 49.99 }
];
let nextId = 3;

// ============================================
// CRUD ENDPOINTS
// ============================================

// CREATE - POST /api/items
// Create a new item
app.post('/api/items', (req, res) => {
  const { name, description, price } = req.body;

  // Validation
  if (!name || !description) {
    return res.status(400).json({
      error: 'Name and description are required fields'
    });
  }

  if (price !== undefined && (isNaN(price) || price < 0)) {
    return res.status(400).json({
      error: 'Price must be a valid positive number'
    });
  }

  // Create new item
  const newItem = {
    id: nextId++,
    name: name.trim(),
    description: description.trim(),
    price: price !== undefined ? parseFloat(price) : 0,
    createdAt: new Date().toISOString()
  };

  items.push(newItem);

  res.status(201).json({
    message: 'Item created successfully',
    item: newItem
  });
});

// READ - GET /api/items
// Get all items
app.get('/api/items', (req, res) => {
  const { search, minPrice, maxPrice } = req.query;
  let filteredItems = [...items];

  // Filter by search term (name or description)
  if (search) {
    const searchLower = search.toLowerCase();
    filteredItems = filteredItems.filter(item =>
      item.name.toLowerCase().includes(searchLower) ||
      item.description.toLowerCase().includes(searchLower)
    );
  }

  // Filter by price range
  if (minPrice) {
    const min = parseFloat(minPrice);
    if (!isNaN(min)) {
      filteredItems = filteredItems.filter(item => item.price >= min);
    }
  }

  if (maxPrice) {
    const max = parseFloat(maxPrice);
    if (!isNaN(max)) {
      filteredItems = filteredItems.filter(item => item.price <= max);
    }
  }

  res.json({
    count: filteredItems.length,
    items: filteredItems
  });
});

// READ - GET /api/items/:id
// Get a single item by ID
app.get('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      error: 'Invalid ID format'
    });
  }

  const item = items.find(i => i.id === id);

  if (!item) {
    return res.status(404).json({
      error: `Item with ID ${id} not found`
    });
  }

  res.json(item);
});

// UPDATE - PUT /api/items/:id
// Update an entire item (replace)
app.put('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      error: 'Invalid ID format'
    });
  }

  const itemIndex = items.findIndex(i => i.id === id);

  if (itemIndex === -1) {
    return res.status(404).json({
      error: `Item with ID ${id} not found`
    });
  }

  const { name, description, price } = req.body;

  // Validation
  if (!name || !description) {
    return res.status(400).json({
      error: 'Name and description are required fields'
    });
  }

  if (price !== undefined && (isNaN(price) || price < 0)) {
    return res.status(400).json({
      error: 'Price must be a valid positive number'
    });
  }

  // Update item
  const updatedItem = {
    id: id,
    name: name.trim(),
    description: description.trim(),
    price: price !== undefined ? parseFloat(price) : 0,
    createdAt: items[itemIndex].createdAt,
    updatedAt: new Date().toISOString()
  };

  items[itemIndex] = updatedItem;

  res.json({
    message: 'Item updated successfully',
    item: updatedItem
  });
});

// UPDATE - PATCH /api/items/:id
// Partially update an item
app.patch('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      error: 'Invalid ID format'
    });
  }

  const itemIndex = items.findIndex(i => i.id === id);

  if (itemIndex === -1) {
    return res.status(404).json({
      error: `Item with ID ${id} not found`
    });
  }

  const { name, description, price } = req.body;
  const currentItem = items[itemIndex];

  // Partial update - only update provided fields
  const updatedItem = {
    ...currentItem,
    name: name !== undefined ? name.trim() : currentItem.name,
    description: description !== undefined ? description.trim() : currentItem.description,
    price: price !== undefined ? parseFloat(price) : currentItem.price,
    updatedAt: new Date().toISOString()
  };

  // Validation
  if (updatedItem.name === '' || updatedItem.description === '') {
    return res.status(400).json({
      error: 'Name and description cannot be empty'
    });
  }

  if (isNaN(updatedItem.price) || updatedItem.price < 0) {
    return res.status(400).json({
      error: 'Price must be a valid positive number'
    });
  }

  items[itemIndex] = updatedItem;

  res.json({
    message: 'Item partially updated successfully',
    item: updatedItem
  });
});

// DELETE - DELETE /api/items/:id
// Delete an item
app.delete('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      error: 'Invalid ID format'
    });
  }

  const itemIndex = items.findIndex(i => i.id === id);

  if (itemIndex === -1) {
    return res.status(404).json({
      error: `Item with ID ${id} not found`
    });
  }

  const deletedItem = items.splice(itemIndex, 1)[0];

  res.json({
    message: 'Item deleted successfully',
    item: deletedItem
  });
});

// DELETE - DELETE /api/items
// Delete all items (optional utility endpoint)
app.delete('/api/items', (req, res) => {
  const count = items.length;
  items = [];
  nextId = 1;

  res.json({
    message: `All items (${count}) deleted successfully`
  });
});

// ============================================
// HEALTH CHECK & ROOT ENDPOINTS
// ============================================

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to CRUD Endpoints API',
    version: '1.0.0',
    endpoints: {
      'GET /api/items': 'Get all items',
      'GET /api/items/:id': 'Get item by ID',
      'POST /api/items': 'Create new item',
      'PUT /api/items/:id': 'Update entire item',
      'PATCH /api/items/:id': 'Partially update item',
      'DELETE /api/items/:id': 'Delete item by ID',
      'DELETE /api/items': 'Delete all items',
      'GET /health': 'Health check'
    }
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    totalItems: items.length
  });
});

// ============================================
// ERROR HANDLING
// ============================================

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.path,
    method: req.method
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message || 'An unexpected error occurred'
  });
});

// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
  console.log('===========================================');
  console.log('🚀 CRUD Endpoints Server Running');
  console.log('===========================================');
  console.log(`📍 Server: http://localhost:${PORT}`);
  console.log(`📊 Health: http://localhost:${PORT}/health`);
  console.log(`📦 API: http://localhost:${PORT}/api/items`);
  console.log('===========================================');
  console.log('Available Endpoints:');
  console.log('  GET    /api/items          - Get all items');
  console.log('  GET    /api/items/:id      - Get item by ID');
  console.log('  POST   /api/items          - Create new item');
  console.log('  PUT    /api/items/:id      - Update entire item');
  console.log('  PATCH  /api/items/:id      - Partially update item');
  console.log('  DELETE /api/items/:id     - Delete item by ID');
  console.log('  DELETE /api/items          - Delete all items');
  console.log('===========================================');
});

