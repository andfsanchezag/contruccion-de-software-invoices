## Usage Examples

### 1. Create Invoice
**Endpoint:** `POST /invoices`

**Request Body:**
```
{
	"petId": "PET123",
	"ownerId": "123456789",
	"orderId": "ORD001",
	"productName": "Antibiotic",
	"value": 150.5,
	"quantity": 2,
	"date": "2025-10-03"
}
```
**Body Explanation:**
- `petId`: Pet identifier (string)
- `ownerId`: Owner document ID (string, will be encrypted)
- `orderId`: Order identifier (string, optional)
- `productName`: Name of the product (string)
- `value`: Product value (float)
- `quantity`: Quantity sold (integer)
- `date`: Invoice date (YYYY-MM-DD)

**cURL Example:**
```
curl -X POST http://localhost:3000/invoices \
	-H "Content-Type: application/json" \
	-d '{"petId":"PET123","ownerId":"123456789","orderId":"ORD001","productName":"Antibiotic","value":150.5,"quantity":2,"date":"2025-10-03"}'
```

**Response:**
```
{
	"invoiceId": 1,
	"petId": "PET123",
	"ownerId": "123456789",
	"orderId": "ORD001",
	"productName": "Antibiotic",
	"value": 150.5,
	"quantity": 2,
	"date": "2025-10-03"
}
```

### 2. Update Invoice
**Endpoint:** `PUT /invoices/:id`

**Request Body:**
```
{
	"productName": "Antibiotic Updated",
	"value": 175.0,
	"quantity": 3
}
```
**Body Explanation:**
- Only the fields to update are required.

**cURL Example:**
```
curl -X PUT http://localhost:3000/invoices/1 \
	-H "Content-Type: application/json" \
	-d '{"productName":"Antibiotic Updated","value":175.0,"quantity":3}'
```

**Response:**
```
{
	"invoiceId": 1,
	"petId": "PET123",
	"ownerId": "123456789",
	"orderId": "ORD001",
	"productName": "Antibiotic Updated",
	"value": 175.0,
	"quantity": 3,
	"date": "2025-10-03"
}
```

### 3. Get All Invoices
**Endpoint:** `GET /invoices`

**cURL Example:**
```
curl http://localhost:3000/invoices
```

**Response:**
```
[
	{
		"invoiceId": 1,
		"petId": "PET123",
		"ownerId": "123456789",
		"orderId": "ORD001",
		"productName": "Antibiotic Updated",
		"value": 175.0,
		"quantity": 3,
		"date": "2025-10-03"
	}
]
```

### 4. Get Invoices by Order ID
**Endpoint:** `GET /invoices/order/:orderId`

**cURL Example:**
```
curl http://localhost:3000/invoices/order/ORD001
```

**Response:**
```
[
	{
		"invoiceId": 1,
		"petId": "PET123",
		"ownerId": "123456789",
		"orderId": "ORD001",
		"productName": "Antibiotic Updated",
		"value": 175.0,
		"quantity": 3,
		"date": "2025-10-03"
	}
]
```

### 5. Get Invoices by Owner ID
**Endpoint:** `GET /invoices/owner/:ownerId`

**cURL Example:**
```
curl http://localhost:3000/invoices/owner/123456789
```

**Response:**
```
[
	{
		"invoiceId": 1,
		"petId": "PET123",
		"ownerId": "123456789",
		"orderId": "ORD001",
		"productName": "Antibiotic Updated",
		"value": 175.0,
		"quantity": 3,
		"date": "2025-10-03"
	}
]
```

### 6. Get Invoices by Pet ID
**Endpoint:** `GET /invoices/pet/:petId`

**cURL Example:**
```
curl http://localhost:3000/invoices/pet/PET123
```

**Response:**
```
[
	{
		"invoiceId": 1,
		"petId": "PET123",
		"ownerId": "123456789",
		"orderId": "ORD001",
		"productName": "Antibiotic Updated",
		"value": 175.0,
		"quantity": 3,
		"date": "2025-10-03"
	}
]
```

## Postman Collection
Save the following as `InvoiceAPI.postman_collection.json` and import it into Postman:
```json
{
	"info": {
		"name": "Invoice API",
		"schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
	},
	"item": [
		{
			"name": "Create Invoice",
			"request": {
				"method": "POST",
				"header": [{ "key": "Content-Type", "value": "application/json" }],
				"body": {
					"mode": "raw",
					"raw": "{\n  \"petId\": \"PET123\",\n  \"ownerId\": \"123456789\",\n  \"orderId\": \"ORD001\",\n  \"productName\": \"Antibiotic\",\n  \"value\": 150.5,\n  \"quantity\": 2,\n  \"date\": \"2025-10-03\"\n}"
				},
				"url": { "raw": "http://localhost:3000/invoices", "protocol": "http", "host": ["localhost"], "port": "3000", "path": ["invoices"] }
			}
		},
		{
			"name": "Update Invoice",
			"request": {
				"method": "PUT",
				"header": [{ "key": "Content-Type", "value": "application/json" }],
				"body": {
					"mode": "raw",
					"raw": "{\n  \"productName\": \"Antibiotic Updated\",\n  \"value\": 175.0,\n  \"quantity\": 3\n}"
				},
				"url": { "raw": "http://localhost:3000/invoices/1", "protocol": "http", "host": ["localhost"], "port": "3000", "path": ["invoices", "1"] }
			}
		},
		{
			"name": "Get All Invoices",
			"request": {
				"method": "GET",
				"url": { "raw": "http://localhost:3000/invoices", "protocol": "http", "host": ["localhost"], "port": "3000", "path": ["invoices"] }
			}
		},
		{
			"name": "Get Invoices by Order ID",
			"request": {
				"method": "GET",
				"url": { "raw": "http://localhost:3000/invoices/order/ORD001", "protocol": "http", "host": ["localhost"], "port": "3000", "path": ["invoices", "order", "ORD001"] }
			}
		},
		{
			"name": "Get Invoices by Owner ID",
			"request": {
				"method": "GET",
				"url": { "raw": "http://localhost:3000/invoices/owner/123456789", "protocol": "http", "host": ["localhost"], "port": "3000", "path": ["invoices", "owner", "123456789"] }
			}
		},
		{
			"name": "Get Invoices by Pet ID",
			"request": {
				"method": "GET",
				"url": { "raw": "http://localhost:3000/invoices/pet/PET123", "protocol": "http", "host": ["localhost"], "port": "3000", "path": ["invoices", "pet", "PET123"] }
			}
		}
	]
}
```

# Invoice API Documentation

## Overview
This project is a Node.js REST API for managing invoices, built with Express, Sequelize ORM, and MySQL. It follows the hexagonal (ports and adapters) architecture, separating domain, application, infrastructure, and interface layers for maintainability and scalability.

## Architecture
- **Domain Layer**: Contains core business models (`src/domain/models/invoice.js`).
- **Application Layer**: Contains services like encryption (`src/application/encryptionService.js`).
- **Infrastructure Layer**: Handles database connection and repositories (`src/infrastructure/db/connection.js`, `src/infrastructure/repositories/invoiceRepository.js`).
- **Interface Layer**: Contains controllers and routes for HTTP requests (`src/interfaces/controllers/invoiceController.js`, `src/interfaces/routes/invoiceRoutes.js`).

## Features
- Auto-creates the MySQL database if it does not exist.
- Runs migrations automatically on startup.
- Encrypts owner document ID for privacy, but allows searching by it.
- CRUD operations for invoices.
- Query invoices by order ID, owner ID, pet ID, or get all invoices.

## Endpoints
- `POST /invoices` - Create a new invoice
- `PUT /invoices/:id` - Update invoice by ID
- `GET /invoices` - Get all invoices
- `GET /invoices/order/:orderId` - Get invoices by order ID
- `GET /invoices/owner/:ownerId` - Get invoices by owner ID (encrypted search)
- `GET /invoices/pet/:petId` - Get invoices by pet ID

## Setup & Execution
1. **Install MySQL** and ensure it is running.
2. **Clone the repository** and navigate to the project folder.
3. **Configure environment variables** in `.env`:
	 - `DB_HOST` (default: localhost)
	 - `DB_USER` (default: root)
	 - `DB_PASS` (default: empty)
	 - `DB_NAME` (default: invoices_db)
	 - `PORT` (default: 3000)
	 - `SECRET_KEY` (for encryption)
4. **Install dependencies**:
	 ```
	 npm install
	 ```
5. **Run the API**:
	 ```
	 npm run dev
	 ```
	 The API will auto-create the database and apply migrations.

## Dependencies
### Node.js
The JavaScript runtime environment that executes the server-side code. Required to run the API and manage dependencies.

### Express
A minimal and flexible Node.js web application framework. Used to create RESTful endpoints, handle HTTP requests, and manage middleware.

### Sequelize
An ORM (Object-Relational Mapper) for Node.js. It provides a structured way to interact with MySQL databases using JavaScript objects and models, and handles migrations and schema synchronization.

### mysql2
A MySQL client for Node.js. Used by Sequelize to connect to the MySQL database, and also directly for database creation if it does not exist.

### dotenv
Loads environment variables from a `.env` file into `process.env`. This allows secure and flexible configuration of database credentials, ports, and encryption keys without hardcoding them in the codebase.

### crypto-js
Provides cryptographic algorithms for JavaScript. Used to encrypt and decrypt sensitive data (like owner document IDs) before storing or querying the database.

### nodemon (dev)
A development tool that automatically restarts the Node.js application when file changes are detected. Speeds up development and testing by eliminating the need to manually restart the server.

## Invoice Model
| Field         | Type    | Description                                 |
|---------------|---------|---------------------------------------------|
| invoiceId     | int     | Unique invoice ID (auto-increment)          |
| petId         | string  | Pet ID                                      |
| ownerId       | string  | Owner document ID (encrypted)                |
| orderId       | string  | Order ID (for medication sales)              |
| productName   | string  | Product name                                |
| value         | float   | Product value                               |
| quantity      | int     | Quantity                                    |
| date          | date    | Invoice date                                |

## How Encryption Works
- The owner document ID is encrypted using AES before saving to the database.
- When searching by owner ID, the API encrypts the search value and matches it against the encrypted value in the DB.
- When returning invoice data, the owner ID is decrypted for display.

## Project Structure
```
src/
	app.js
	domain/
		models/
			invoice.js
	application/
		encryptionService.js
	infrastructure/
		db/
			connection.js
		repositories/
			invoiceRepository.js
	interfaces/
		controllers/
			invoiceController.js
		routes/
			invoiceRoutes.js
.env
README.md
```

## Notes
- Ensure your MySQL user has privileges to create databases.
- The API is ready for extension with more domain logic, adapters, or ports.
- For production, update environment variables and consider using migrations tools for more complex schema changes.

## Contact
For questions or improvements, open an issue or contact the maintainer.
