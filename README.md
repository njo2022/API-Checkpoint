# React Users App

This project is a simple React application that displays a list of users retrieved from an external API. It utilizes the `useState` and `useEffect` hooks for state management and side effects, and the `axios` library for making HTTP requests.

## Features

- Fetches user data from an external API (https://jsonplaceholder.typicode.com/users)
- Displays a list of users with their names and emails
- Modular components for better maintainability

## Technologies Used

- React
- TypeScript
- Axios
- CSS

## Getting Started

### Prerequisites

Make sure you have Node.js and npm installed on your machine.

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:

   ```
   cd react-users-app
   ```

3. Install the dependencies:

   ```
   npm install
   ```

### Running the Application

To start the application, run:

```
npm start
```

This will start the development server and open the application in your default web browser.

### Folder Structure

```
react-users-app
├── src
│   ├── components
│   │   ├── App.tsx
│   │   ├── UserList.tsx
│   │   └── UserItem.tsx
│   ├── services
│   │   └── api.ts
│   ├── types
│   │   └── index.ts
│   ├── index.tsx
│   └── App.css
├── public
│   └── index.html
├── package.json
├── tsconfig.json
└── README.md
```

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.

## License

This project is open source and available under the [MIT License](LICENSE).