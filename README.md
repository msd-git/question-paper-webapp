# Question Paper Generator

## Overview
The Question Paper Generator is a web application designed to help educators create customized question papers efficiently. This single-page application allows users to input various types of questions and generate a formatted question paper based on their specifications.

## Features
- **Heading Section**: Input for marks, duration, and date & time.
- **Choose the Answer**: Add multiple-choice questions with options and total marks.
- **Fill in the Blanks**: Create fill-in-the-blank questions with total marks.
- **Match the Following**: Input key-value pairs for matching questions and total marks.
- **2 Marks Questions**: Add questions that are worth 2 marks each.
- **5 Marks Questions**: Add questions that are worth 5 marks each.

## Project Structure
```
question-paper-generator
├── src
│   ├── index.html          # Main HTML document for the application
│   ├── styles
│   │   └── style.css       # CSS styles for the application
│   ├── scripts
│   │   ├── app.js          # Main JavaScript file for handling interactions
│   │   ├── components.js    # Reusable components for the application
│   │   └── utils.js        # Utility functions for common tasks
│   └── assets
│       └── fonts           # Font files used in the application
├── package.json            # Configuration file for npm
└── README.md               # Documentation for the project
```

## Getting Started
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd question-paper-generator
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Open `src/index.html` in your web browser to view the application.

## Usage
- Fill in the required fields in each section to create your question paper.
- Click on the "Generate Question Paper" button to see the formatted output.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.