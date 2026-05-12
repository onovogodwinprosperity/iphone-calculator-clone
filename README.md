# Calculator App

A simple, lightweight calculator app for basic arithmetic (addition, subtraction, multiplication, division).

## Features

- Basic operations: `+`, `-`, `*`, `/`.
- Decimal support and clear (`C`) button.
- Keyboard input support for numbers and operators.
- Simple, responsive UI suitable for desktop and mobile.

## Demo

Open the app in your browser (see Installation). Click buttons or use your keyboard to enter numbers and operators. Press `=` to evaluate.

## Installation

1. Clone the repository:

   git clone <repo-url>

2. Open the app in a browser:

   - If the app is a single HTML file, open it directly (double-click or `File → Open`).
   - Or run a local static server from the app directory:

     ```bash
     # from the project directory
     python3 -m http.server 8000
     # then open http://localhost:8000 in your browser
     ```

## Usage

- Click digits and operators to build an expression.
- Press `=` or `Enter` to evaluate the expression.
- Use `C` to clear the current input.
- Keyboard tips: use number keys and `+ - * /` for operations, `Enter` for evaluate, and `Backspace` to delete.

## Developer Notes

- The UI is plain HTML/CSS and behavior is implemented in JavaScript. Look for the main script file (e.g., `index.js` or `app.js`).
- To modify behavior, edit the JavaScript file and refresh the browser.

## Contributing

Contributions are welcome. Open an issue or submit a pull request with a clear description of changes and any relevant tests.

## License

This project is open-source. Add a license file (e.g., `LICENSE`) if you want to specify terms.
