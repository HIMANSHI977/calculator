Calculator Functionality

Display & Input Handling

display grabs the input field where numbers and operators appear.

The append(value) function adds whatever button you press (numbers, +, -, *, /, %) to the display.

clearDisplay() empties the display so you can start fresh.

Calculation Logic

calculate() evaluates the expression in the display.

It uses eval() to process the string as a JavaScript math expression.

If the expression is invalid (like ++ or empty), it shows "Error".

Percentage Handling

In the current version, % is treated as JavaScript’s remainder operator.

Example: 89 % 10 gives 9.

This avoids confusing results like 0.891 and aligns with typical modulo operations in JS.

Error Handling

Any invalid math input triggers the catch block in calculate().

Instead of crashing, it shows "Error" in the display.

Overall Flow

User clicks buttons → append() updates display → calculate() computes result → display shows number or "Error" → clearDisplay() resets everything.
