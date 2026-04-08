 // Get the display elements from HTML
    let display = document.getElementById("display");
    let expressionDisplay = document.getElementById("expression");
    
    // Variables to store calculator state
    let currentInput = "0";           // The number currently being typed
    let operator = null;              // The math operation (+, -, *, /)
    let previousValue = null;         // The first number in the calculation
    let shouldResetDisplay = false;   // Flag to know if we should start fresh
    let fullExpression = "";          // The complete calculation shown on top

    // Update both displays
    function updateDisplay() {
      display.textContent = currentInput;                    // Bottom: current number
      expressionDisplay.textContent = fullExpression;        // Top: full calculation
    }

    // When a number button is clicked
    function appendNumber(num) {
      // If we just finished a calculation, start fresh
      if (shouldResetDisplay) {
        currentInput = num;
        shouldResetDisplay = false;
      } else {
        // Replace initial "0" with the number
        if (currentInput === "0" && num !== ".") {
          currentInput = num;
        } 
        // Don't allow multiple decimal points
        else if (num === "." && currentInput.includes(".")) {
          return;
        } 
        // Add the number to what we're typing
        else {
          currentInput += num;
        }
      }
      
      // Update the expression to show what we're typing
      if (previousValue !== null && operator !== null) {
        fullExpression = previousValue + " " + operator + " " + currentInput;
      }
      
      updateDisplay();
    }

    // When an operator button is clicked (+, -, *, /)
    function appendOperator(op) {
      // If there's already a calculation in progress, solve it first
      if (operator !== null && !shouldResetDisplay) {
        calculate();
        fullExpression = currentInput + " " + op + " ";
      } else {
        // Start building the expression
        fullExpression = currentInput + " " + op + " ";
      }
      
      previousValue = parseFloat(currentInput);  // Save the current number
      operator = op;                             // Save which operation to do
      shouldResetDisplay = true;                 // Ready for next number
      updateDisplay();
    }

    // When equals button is clicked
    function calculate() {
      // Make sure we have everything we need
      if (operator === null || previousValue === null) return;

      const currentValue = parseFloat(currentInput);
      let result;

      // Show the complete calculation
      if (!shouldResetDisplay) {
        fullExpression = previousValue + " " + operator + " " + currentInput + " =";
      }

      // Do the math based on which operator was chosen
      switch (operator) {
        case "+":
          result = previousValue + currentValue;
          break;
        case "-":
          result = previousValue - currentValue;
          break;
        case "*":
        case "×":
          result = previousValue * currentValue;
          break;
        case "/":
          // Don't allow division by zero
          if (currentValue === 0) {
            alert("Cannot divide by zero!");
            clearDisplay();
            return;
          }
          result = previousValue / currentValue;
          break;
        default:
          return;
      }

      // Show the result
      currentInput = result.toString();
      operator = null;
      previousValue = null;
      shouldResetDisplay = true;
      updateDisplay();
      
      // Clear the expression after 1.5 seconds
      setTimeout(() => {
        fullExpression = "";
        updateDisplay();
      }, 1500);
    }

    // Clear everything and start over
    function clearDisplay() {
      currentInput = "0";
      operator = null;
      previousValue = null;
      shouldResetDisplay = false;
      fullExpression = "";
      updateDisplay();
    }

    // Delete the last digit typed
    function deleteLast() {
      // Don't delete after a calculation
      if (shouldResetDisplay) {
        return;
      }
      
      // Remove last character
      if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
      } else {
        currentInput = "0";
      }
      
      // Update expression while deleting
      if (previousValue !== null && operator !== null) {
        fullExpression = previousValue + " " + operator + " " + currentInput;
      }
      
      updateDisplay();
    }