1. Sum API (BE)
- This is the BE part of a small technical test.

- The API provides a single endpoint that accepts two numbers and returns their sum.

2. Tech stack
- NodeJS
- Express
- JS
- CORS

3. Features
- POST endpoint to calculate sum.
- Input validation.
- JSON-based request and resonse
- CORS enbled for local development

4. Run file
- npm install
- npm run dev

The server will run on: http://localhost:8080

5. API endpoint
POST/sum

Resquest body
{
    "numberA" : 10,
    "numberB" : 8,
}

Response 
{
    "result" : 18
}

Validation 
- Both values must be provided. 
- Both values must be numbers.
- Returns appropriate HTTP status codes for errors.

***NOTES
- The API is kept minimmal as requested.
- Error handling is implemmented for invalid input