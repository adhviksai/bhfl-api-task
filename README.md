# BFHL Data Processing API

A simple and robust REST API built with Node.js and Express that processes an array of data and returns a structured JSON object containing classified information. This project is configured for seamless deployment on Vercel.

## Live API Endpoint

The API is hosted on Vercel and is available at the following URL:

`https://bhfl-api-task.vercel.app`

## API Endpoint Details

-   **Method:** `POST`
-   **Route:** `/bfhl`
-   **Success Status Code:** `200`

---

## Request Format

The API expects a JSON object with a single key, `data`, which should contain an array of strings. The strings can be numbers, single alphabets, multi-character alphabetic strings, or special characters.

### Example Request Body:

```json
{
  "data": ["a", "1", "334", "4", "R", "$", "DOE"]
}
```

---

## Response Format

The API returns a JSON object containing the processed data.

### Example Success Response:

```json
{
    "is_success": true,
    "user_id": "adhvik_sai_08042004",
    "email": "adhvik.sai@example.com",
    "roll_number": "22BCE1733",
    "odd_numbers": [
        "1"
    ],
    "even_numbers": [
        "334",
        "4"
    ],
    "alphabets": [
        "A",
        "R",
        "DOE"
    ],
    "special_characters": [
        "$"
    ],
    "sum": "339",
    "concat_string": "EoDrA"
}
```

---

## How to Run Locally

To run this project on your local machine, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/adhviksai/bhfl-api-task.git](https://github.com/adhviksai/bhfl-api-task.git)
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd bhfl-api-task
    ```

3.  **Install the dependencies:**
    ```bash
    npm install
    ```

4.  **Start the server:**
    ```bash
    npm start
    ```
    The server will start on `http://localhost:3000`.

---

## Deployment

This project includes a `vercel.json` file, making it ready for instant, zero-config deployment on [Vercel](https://vercel.com/).
