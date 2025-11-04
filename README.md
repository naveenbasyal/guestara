
## API Documentation

### Base URL
```
http://localhost:3000/api
```

### Categories

#### 1. Create Category
```
POST /categories
Content-Type: application/json

{
  "name": "Beverages",
  "image": "https://example.com/beverages.jpg",
  "description": "Hot and cold beverages",
  "taxApplicability": true,
  "tax": 5,
  "taxType": "percentage"
}
```

#### 2. Get All Categories
```
GET /categories
```

#### 3. Get Category by ID or Name
```
GET /categories/:identifier
Example: GET /categories/Beverages
Example: GET /categories/507f1f77bcf86cd799439011
```

#### 4. Update Category
```
PUT /categories/:id
Content-Type: application/json

{
  "description": "Updated description",
  "tax": 7
}
```

### Sub-Categories

#### 1. Create Sub-Category
```
POST /subcategories
Content-Type: application/json

{
  "name": "Coffee",
  "image": "https://example.com/coffee.jpg",
  "description": "Various coffee types",
  "categoryId": "507f1f77bcf86cd799439011"
}
```

#### 2. Get All Sub-Categories
```
GET /subcategories
```

#### 3. Get Sub-Categories by Category
```
GET /subcategories/category/:categoryId
```

#### 4. Get Sub-Category by ID or Name
```
GET /subcategories/:identifier
```

#### 5. Update Sub-Category
```
PUT /subcategories/:id
```

### Items

#### 1. Create Item
```
POST /items
Content-Type: application/json

{
  "name": "Cappuccino",
  "image": "https://example.com/cappuccino.jpg",
  "description": "Classic cappuccino",
  "taxApplicability": true,
  "tax": 5,
  "baseAmount": 150,
  "discount": 10,
  "subCategoryId": "507f1f77bcf86cd799439011"
}
```

#### 2. Get All Items
```
GET /items
```

#### 3. Get Items by Category
```
GET /items/category/:categoryId
```

#### 4. Get Items by Sub-Category
```
GET /items/subcategory/:subCategoryId
```

#### 5. Get Item by ID or Name
```
GET /items/:identifier
```

#### 6. Search Items by Name
```
GET /items/search?name=cappuccino
```

#### 7. Update Item
```
PUT /items/:id
```

---

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

---

## Testing with Postman

1. Import the API endpoints into Postman
2. Set base URL: `http://localhost:3000/api`
3. Test in this order:
   - Create Category
   - Create Sub-Category (with categoryId from step 1)
   - Create Item (with subCategoryId from step 2)
   - Test GET, UPDATE, and SEARCH endpoints

   ---

   ## Assignment Questions

   ### 1. Which database you have chosen and why?

   **MongoDB** was chosen for this project for the following reasons:

   - **Schema Flexibility**: MongoDB's document-based structure is perfect for menu management where categories, subcategories, and items may have varying attributes. The schema can easily evolve without complex migrations.

   - **JSON-like Documents**: MongoDB stores data in BSON format (similar to JSON), which maps naturally to JavaScript objects. This makes it seamless to work with Node.js and Express.

   - **Rich Querying**: MongoDB provides powerful query capabilities including text search (used for item name search), regular expressions, and complex filtering options.

   - **Relational Features**: Despite being NoSQL, MongoDB supports references and population (similar to SQL joins) which is perfect for our hierarchical menu structure (Category → SubCategory → Items).

   - **Performance**: MongoDB handles read-heavy operations efficiently, which is common in menu applications where items are frequently browsed but less frequently updated.

   - **Scalability**: MongoDB scales horizontally well, making it suitable if the application needs to handle large restaurant chains with extensive menus.

   - **Developer Experience**: Mongoose ODM provides excellent TypeScript support, schema validation, and middleware hooks that make development faster and more maintainable.

   ### 2. Three things that you learned from this assignment

   1. **TypeScript Integration with Express & MongoDB**: 
      - Learned how to properly structure a TypeScript project with Express.js
      - Understanding how to create TypeScript interfaces that map to Mongoose schemas
      - Using generic types with Mongoose documents for better type safety
      - Configuring tsconfig.json for optimal Node.js development

   2. **Advanced Mongoose Features**:
      - **Pre-save Hooks**: Implemented automatic calculation of totalAmount before saving items
      - **Custom Validation**: Created validators that check related fields (e.g., tax required when taxApplicability is true)
      - **Compound Indexes**: Learned to create indexes for optimizing queries on multiple fields
      - **Text Indexes**: Implemented text search capabilities for item name searching
      - **Population**: Using Mongoose populate to handle references between collections

   3. **RESTful API Design Patterns**:
      - Implementing flexible endpoints that accept both ID and name as identifiers
      - Structuring responses with consistent format (success flag, data, message)
      - Proper error handling with centralized error middleware
      - Using HTTP status codes appropriately (201 for creation, 404 for not found, etc.)
      - Inheriting default values from parent entities (subcategory inheriting tax from category)

   ### 3. What was the most difficult part of the assignment?

   The most challenging aspect was **implementing the hierarchical data inheritance and validation logic**:

   - **Tax Inheritance**: Ensuring subcategories automatically inherit tax settings from their parent category when not explicitly provided, while still allowing overrides.

- **Flexible Item Creation**: Items can belong to either a category OR a subcategory, requiring custom validation to ensure at least one parent is specified.

- **Automatic Calculations**: Implementing the totalAmount calculation that updates correctly during both creation and updates, especially when only baseAmount or discount is modified.

- **Dual Identifier Lookups**: Creating endpoints that intelligently handle both MongoDB ObjectIds and string names required validation logic to distinguish between the two formats.

- **Related Entity Validation**: When creating subcategories or items, verifying that the parent category/subcategory exists before allowing creation, while maintaining good performance.

### 4. What you would have done differently given more time?

1. **Input Validation & Sanitization**:
   - Implement express-validator for comprehensive request validation
   - Add URL validation for image fields
   - Sanitize user inputs to prevent injection attacks
   - Add request rate limiting to prevent abuse

2. **Authentication & Authorization**:
   - Implement JWT-based authentication
   - Add role-based access control (admin, manager, viewer)
   - Protect write operations (POST, PUT, DELETE) with authentication
   - Add API key authentication for external integrations

3. **Advanced Features**:
   - **Pagination**: Add limit/offset or cursor-based pagination for large datasets
   - **Filtering & Sorting**: Allow filtering by multiple criteria (tax range, price range)
   - **Bulk Operations**: Endpoints to create/update multiple items at once
   - **Soft Deletes**: Instead of hard deleting, mark records as inactive
   - **Audit Logging**: Track who created/modified records and when

4. **Testing**:
   - Unit tests for controllers and models using Jest
   - Integration tests for API endpoints using Supertest
   - Test coverage reports
   - Mock database for testing

5. **Performance Optimization**:
   - Implement Redis caching for frequently accessed data
   - Add database query optimization and explain analysis
   - Implement connection pooling
   - Add response compression middleware

6. **Documentation**:
   - Generate API documentation using Swagger/OpenAPI
   - Add JSDoc comments for all functions
   - Create Postman collection with example requests
   - Add architecture diagrams

7. **File Upload**:
   - Instead of URLs, implement actual file upload using Multer
   - Store images on cloud storage (AWS S3, Cloudinary)
   - Image optimization and thumbnail generation
   - Validate file types and sizes

8. **Data Relationships**:
   - Add cascade delete (delete subcategories when category is deleted)
   - Implement virtual fields for counting related items
   - Add aggregation endpoints (total items per category, average prices)


10. **Error Handling Enhancement**:
    - Custom error classes for different error types
    - More descriptive error messages
    - Error logging to external services (Sentry)
    - Better handling of database connection failures

---
