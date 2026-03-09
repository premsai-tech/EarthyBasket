# Earthy Basket

A premium fullstack organic e-commerce application built with the MERN stack.

## Tech Stack

- **Frontend**: React (Vite), Vanilla CSS (Premium Design), Lucide React
- **Backend**: Node.js, Express
- **Database**: MongoDB

## Getting Started

### Prerequisites

- Node.js installed
- MongoDB installed and running locally

### Installation

1.  **Clone the repository** (if applicable)
2.  **Install Dependencies**:

    ```bash
    # Server
    cd server
    npm install

    # Client
    cd client
    npm install
    ```

### Running the Application

1.  **Start the Backend Server**:
    ```bash
    cd server
    node index.js
    # Server runs on http://localhost:5000
    ```

2.  **Start the Frontend**:
    ```bash
    cd client
    npm run dev
    # Client runs on http://localhost:5173
    ```

3.  **Seed Database** (Optional):
    To populate the database with sample organic products:
    ```bash
    cd server
    node seed.js
    ```

## Project Structure

- `client/`: React frontend application
- `server/`: Node.js/Express backend API

## Features

- **Premium UI/UX**: Custom-designed interface with smooth interactions.
- **Product Catalog**: Browsable organic products with categories.
- **Product Details**: Detailed view with ratings and descriptions.
- **Responsive Design**: Mobile-friendly layout.
