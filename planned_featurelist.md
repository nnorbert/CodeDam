# Planned widget feature list

Widgets to add so CodeDam can cover more of the programs its engine can already run.

The playground teaches imperative JavaScript and Python. A program is a sequence of statements. Expressions sit in slots and produce a value. Values today are text, numbers, booleans, and empty (`null` / `undefined` in JavaScript, `None` in Python). Blocks with a body (If, If-Else, While, Repeat N) already own a nested canvas and a scope. Execution already pauses on a step, and it can wait without counting a step (the input and output popups do this). Every widget renders both languages.

The widgets below stay inside that model. They are what turns the current blocks — greeting, arithmetic, an age check, a counter, a sentence — into quizzes, small games, and lists. Sprites, a drawing canvas, sound, and animation are a different product and are not part of this list.

Suggested type strings follow the existing registry (`textLength`, `repeat-n`, `if-else`). Roles match the toolbox: a statement is a step on the canvas, an expression is only dropped into a value slot.

## Lists

Lists are a new kind of value: an ordered group of the values the playground already has. They are 0-based, matching Repeat N, whose index starts at 0. A list lives in a variable the same way a number does. These five widgets are one feature; none of them is useful alone.

### Make a list

| | |
|---|---|
| Toolbox name | Make a list |
| Type | `makeList` |
| Category | Lists (new) |
| Role | Expression |

Builds a list from a row of value slots, the same idea as Text Builder.

The config sets how many slots to show (default 2) and can shrink only down to the last filled slot. Each slot accepts any expression. Empty slots are skipped, so a half-filled block still produces a list of the values that are there. Evaluating the block returns that list in slot order. It does not run as its own step.

Drop it into Create Variable or Set Variable.

Generated code:

- JavaScript: `[a, b, c]`
- Python: `[a, b, c]`

### Add an item

| | |
|---|---|
| Toolbox name | Add an item |
| Type | `listAdd` |
| Category | Lists |
| Role | Statement |

Appends one value to a list that is already stored in a variable.

Config chooses the variable, the same way Set Variable does. One value slot holds the item to add. On its step, the widget evaluates the slot and appends the result to that variable. The list grows by one. Other variables are left alone.

If the chosen variable is not a list, stop the run and say so. Removing or inserting in the middle can wait; append is the operation quizzes and shopping lists need first.

Generated code:

- JavaScript: `items.push(value);`
- Python: `items.append(value)`

### Item at a position

| | |
|---|---|
| Toolbox name | Item at a position |
| Type | `listItem` |
| Category | Lists |
| Role | Expression |

Reads one entry out of a list.

Two slots: the list, and the position (a number expression). Position 0 is the first item. Evaluating returns that item. It does not change the list.

If the position is outside the list, or the value is not a list, stop the run with a short message. A silent empty value hides the bug from the child.

Generated code:

- JavaScript: `items[index]`
- Python: `items[index]`

### Length of a list

| | |
|---|---|
| Toolbox name | Length of a list |
| Type | `listLength` |
| Category | Lists |
| Role | Expression |

How many items are in a list. One slot, the list. Returns a number. An empty list returns 0.

This is separate from Text Length, which counts characters. If the value is not a list, stop the run.

Generated code:

- JavaScript: `items.length`
- Python: `len(items)`

### For each item

| | |
|---|---|
| Toolbox name | For each item |
| Type | `forEach` |
| Category | Lists |
| Role | Statement |

Runs its body once for every item in a list. Same shape as Repeat N: one slot, plus an inner canvas.

The slot takes the list. The body has its own scope with two built-in variables, the way Repeat N provides `index`:

- `item` — the current value
- `index` — the position, starting at 0

Both can be read with Use Variable inside the body, and nowhere outside it. The body may change variables from the outer scope (a score, a total). On each pass the widget sets `item` and `index`, runs the body, then moves to the next item. An empty list runs the body zero times.

If the slot is not a list, stop the run.

Generated code:

- JavaScript: `for (let index = 0; index < items.length; index++) { const item = items[index]; ... }`
- Python: `for index, item in enumerate(items):`

## Random number

| | |
|---|---|
| Toolbox name | Random number |
| Type | `randomNumber` |
| Category | Operations |
| Role | Expression |

A whole number picked at random from a range, including both ends. This is the missing piece for dice, “guess the number”, and rock-paper-scissors.

Two slots: the smallest number and the largest number. Non-numbers are converted the way addition already converts them (`Number(value) || 0`). Decimal inputs are rounded to whole numbers before the pick. If the two ends are out of order, the widget uses the smaller as the start and the larger as the end, so a swapped pair still works.

Each evaluation picks a new number. A Random number block inside a loop gives a new result every pass. It does not take its own step.

Generated code:

- JavaScript: `Math.floor(Math.random() * (high - low + 1)) + low`
- Python: `random.randint(low, high)`, which needs `import random` once at the top of the generated program

## Not equal

| | |
|---|---|
| Toolbox name | Not equal |
| Type | `notEqual` |
| Category | Comparisons |
| Role | Expression |

The pair of Equal. Two slots, left and right. Returns a boolean. It does not take its own step.

Equal uses `==` in both languages and coerces in JavaScript (`"8" == 8` is true). Not equal should do the same with `!=`.

The toolbox already splits Equal and Strict Equal, so this widget needs a sibling:

| | |
|---|---|
| Toolbox name | Strict not equal |
| Type | `strictNotEqual` |
| Category | Comparisons |
| Role | Expression |

Strict not equal uses `!==` in JavaScript, so `"8" !== 8` is true. Python has no `!==`. Strict Equal already renders Python `==`. Strict not equal renders Python `!=`.

Empty slots are treated as empty values, not as zero, so “is not empty” can be built with a Use Value set to null or an empty text.

Generated code, wrapped in parentheses like the other comparisons:

- Not equal: `left != right` in both languages
- Strict not equal: `left !== right` in JavaScript, `left != right` in Python

## Else if

| | |
|---|---|
| Toolbox name | Else if |
| Type | `elseIf` |
| Category | Decisions |
| Role | Statement |

One block for a chain of choices: too low, just right, too high. Nesting If-Else blocks already works, but the generated code and the canvas stop matching the way children describe the decision.

The config sets how many conditions to show (default 2) and whether there is a final else (default yes). Each condition is a slot that accepts a boolean expression. Each branch, including the final else, is its own nested canvas and scope, the same arrangement as If-Else.

Execution checks the conditions from top to bottom, runs the first body whose condition is true, and skips the rest. If none match and there is a final else, that body runs. If none match and there is no else, the block does nothing. Each branch highlights its own line while it runs.

Generated code:

- JavaScript: `if (c1) { ... } else if (c2) { ... } else { ... }`
- Python: `if c1: ... elif c2: ... else: ...`

The final else is omitted in both languages when the config turns it off.

## Repeat until

| | |
|---|---|
| Toolbox name | Repeat until |
| Type | `repeatUntil` |
| Category | Loops |
| Role | Statement |

Runs a body, then stops when a condition becomes true. “Ask until they type quit” and “roll until you get a six” read this way more clearly than a While whose condition is written in the negative.

One condition slot, and a nested body canvas with its own scope, like While. The body always runs at least once. After each pass the condition is evaluated. A true condition ends the loop. A false condition runs the body again.

The widget should guard against a condition that never becomes true, the same way While should: a high iteration cap that stops the run and tells the child the loop did not end.

Generated code differs on purpose, because Python has no `do`/`while`:

- JavaScript: `do { ... } while (!(condition));`
- Python:

```python
while True:
    ...
    if condition:
        break
```

## Stop this loop

| | |
|---|---|
| Toolbox name | Stop this loop |
| Type | `breakLoop` |
| Category | Loops |
| Role | Statement |

Leaves the innermost loop immediately. The rest of that pass does not run, and the loop does not start another pass. Loops that honor it: While, Repeat N, Repeat until, and For each item.

No slots and no config. On its step it ends the loop that contains it. Statements after it in the body are skipped. The program continues with whatever follows the loop.

Placed outside any loop, it stops the run with a short message (“Stop this loop has to be inside a loop”) rather than failing silently.

Generated code is `break` in both languages, indented inside the loop body.

## Upper case

| | |
|---|---|
| Toolbox name | Upper case |
| Type | `textUpper` |
| Category | Text operations |
| Role | Expression |

One text slot. Returns the same text with every letter capitalized. Numbers and other values are turned into text first, the way Text Length already does with `String(value)`. Empty and missing values become an empty text, so the result is still text.

Does not change the original variable. Case matters for Contains and for Equal.

Generated code:

- JavaScript: `String(value).toUpperCase()`
- Python: `str(value).upper()`

## Lower case

| | |
|---|---|
| Toolbox name | Lower case |
| Type | `textLower` |
| Category | Text operations |
| Role | Expression |

Same widget as Upper case, with the opposite transformation. Use it before a comparison when a name or a yes/no answer should ignore capitals.

Generated code:

- JavaScript: `String(value).toLowerCase()`
- Python: `str(value).lower()`

## Contains this text

| | |
|---|---|
| Toolbox name | Contains |
| Type | `textContains` |
| Category | Text operations |
| Role | Expression |

Whether one text occurs inside another. Returns a boolean. Two slots: the text to search, and the text to look for. The check is case-sensitive; Upper case or Lower case on both sides is how a child ignores capitals.

Both values are turned into text first. Looking for an empty text returns true, matching both languages. Does not take its own step.

Generated code:

- JavaScript: `String(text).includes(String(part))`
- Python: `str(part) in str(text)`

## Character at a position

| | |
|---|---|
| Toolbox name | Character at |
| Type | `textCharAt` |
| Category | Text operations |
| Role | Expression |

One character from a text, as a one-character text. Two slots: the text, and the position. Position 0 is the first character, matching list positions and the Repeat N index.

The text is converted with `String` first. A position outside the text stops the run with a short message, same policy as Item at a position.

Generated code:

- JavaScript: `String(text)[index]`
- Python: `str(text)[index]`

## Slice of text

| | |
|---|---|
| Toolbox name | Slice of text |
| Type | `textSlice` |
| Category | Text operations |
| Role | Expression |

A piece of a text, from a start position up to but not including an end position. Three slots: the text, the start, and the end. Both ends are 0-based.

“The first three letters” is start 0 and end 3. If the end is left empty, the slice runs through the last character. If the start is past the end, the result is an empty text, which is what both languages already do. Positions are clamped only by that language rule; this widget does not invent a second meaning.

Generated code:

- JavaScript: `String(text).slice(start, end)`
- Python: `str(text)[start:end]`

## To number

| | |
|---|---|
| Toolbox name | To number |
| Type | `toNumber` |
| Category | Operations |
| Role | Expression |

Turns a value into a number the child can add, compare, and store. One slot.

This is the explicit version of a conversion the arithmetic widgets already do quietly, and it is how text from User Input becomes a number when the input block itself was left on “text”. Decimals are allowed, unlike numeric User Input, which generates Python `int(...)`.

Rules:

- A number stays that number.
- Text is parsed as a decimal (`"3.5"` becomes 3.5, `"8"` becomes 8).
- A boolean becomes 1 or 0.
- Text that is not a number, and empty values, become 0, matching addition’s `Number(value) || 0`, so the program keeps running.

Generated code:

- JavaScript: `Number(value) || 0`
- Python: a small expression that uses `float` and falls back to `0` when the text is not a number. Prefer showing that fallback in the generated code over calling `float` alone, because a bare `float("hello")` crashes and the playground would not.

## To text

| | |
|---|---|
| Toolbox name | To text |
| Type | `toText` |
| Category | Text operations |
| Role | Expression |

Turns any value into text. One slot. Use it when a number should be joined into a sentence without relying on Text Builder, which already wraps each piece in `String(...)`.

At run time this is JavaScript `String(value)`: `null` becomes `"null"`, `undefined` becomes `"undefined"`, `true` becomes `"true"`. Generated Python is `str(value)`, so empty is `"None"` and booleans are `"True"` / `"False"`. That split already exists between `alert` and `print`; the widget should not hide it.

A list becomes the text of its items, which is acceptable. A dedicated “join list with a separator” widget can wait.

Generated code:

- JavaScript: `String(value)`
- Python: `str(value)`

## Round

| | |
|---|---|
| Toolbox name | Round |
| Type | `roundNumber` |
| Category | Operations |
| Role | Expression |

Nearest whole number. One slot. Non-numbers are converted first, the same way as the arithmetic widgets. `3.2` becomes `3`, `3.5` and above become the next whole number. Negative numbers round away from zero at the halfway point in the playground (`-1.5` becomes `-2`), and the generated JavaScript uses `Math.round`.

Python’s `round` uses bankers’ rounding on exact halves (`round(2.5)` is `2`). Generated Python should not pretend otherwise. A short code comment next to the Python line is enough: halves can differ from JavaScript.

Generated code:

- JavaScript: `Math.round(value)`
- Python: `round(value)`

## Absolute value

| | |
|---|---|
| Toolbox name | Absolute value |
| Type | `absoluteValue` |
| Category | Operations |
| Role | Expression |

The value with the sign removed. One slot. `-4` becomes `4`. `4` stays `4`. Non-numbers are converted first. Useful for distance, score differences, and “how far from the target”.

Generated code:

- JavaScript: `Math.abs(value)`
- Python: `abs(value)`

## Smaller of two numbers

| | |
|---|---|
| Toolbox name | Smaller |
| Type | `minNumber` |
| Category | Operations |
| Role | Expression |

The lesser of two numbers. Two slots. Non-numbers are converted first. `Smaller(3, 10)` is `3`.

Generated code:

- JavaScript: `Math.min(a, b)`
- Python: `min(a, b)`

## Larger of two numbers

| | |
|---|---|
| Toolbox name | Larger |
| Type | `maxNumber` |
| Category | Operations |
| Role | Expression |

The greater of two numbers. Two slots. Same conversion rule as Smaller. A score clamp is Larger of the score and 0, then Smaller of that and the maximum.

Generated code:

- JavaScript: `Math.max(a, b)`
- Python: `max(a, b)`

## Yes or no

| | |
|---|---|
| Toolbox name | Yes or no |
| Type | `yesNo` |
| Category | Interactions |
| Role | Expression |

A question with two buttons. Returns a boolean: Yes is `true`, No is `false`. It belongs in a condition slot or on the right of Set Variable, the same places as User Input.

Config is a single prompt title, defaulting to “Yes or no?”. No value-type setting. The block has no slots.

It does not take its own canvas step. The statement that uses it pauses, the popup waits, and that wait uses the existing non-step await, the way User Input does. Cancelling the popup is a No, so the run always receives a boolean and does not hang.

Generated code:

- JavaScript: `confirm("Yes or no?")`
- Python: there is no `confirm`. Generate a small prompt that treats `y` and `yes` (any letter case) as true and anything else as false:

```python
input("Yes or no? ").strip().lower() in ("y", "yes")
```

The playground popup stays two buttons either way. The Python line shows what that answer looks like in a terminal.

## Wait

| | |
|---|---|
| Toolbox name | Wait |
| Type | `wait` |
| Category | Interactions |
| Role | Statement |

Pauses the run for a number of seconds, then continues. Countdowns and “think for a moment” need this. The execution model already supports waiting without treating the wait itself as extra steps.

One slot: how many seconds, a number expression. On its step the line highlights, the slot is evaluated, and the run awaits that many seconds. Then the next statement runs. Zero or a negative number means no pause. A missing slot means no pause. Cap the wait (10 seconds is enough for this audience) so a huge number cannot freeze the playground. Show the capped value in the output only if you also show it in the generated code; otherwise just wait the capped time and generate the number the child entered.

Generated code:

- JavaScript: `await` a delay. The generated snippet can be a commented `setTimeout` of that many milliseconds, since top-level `await` and `sleep` are not what beginners have learned yet. Prefer a one-line comment plus the delay call the project already considers valid JavaScript, and keep it obviously “pause for N seconds”.
- Python: `time.sleep(seconds)`, which needs `import time` once at the top.

The step highlight stays on this widget until the wait finishes.

## Comment

| | |
|---|---|
| Toolbox name | Comment |
| Type | `comment` |
| Category | Interactions, or a small Notes group if the toolbox gets crowded |
| Role | Statement |

A label on the canvas. Config is the comment text, one line, plain text, no slots. It changes no variables and produces no value.

It still counts as a step. The line highlights, the child reads it, and the next step continues. That matches “step through the program” in the tutorials. The text is shown on the block itself, not only inside the config popup.

Generated code is a real comment, skipped by both languages:

- JavaScript: `// the text`
- Python: `# the text`

Quotes and line breaks in the text must not break out of the comment. Store a single line and strip new lines.

## Define a function

| | |
|---|---|
| Toolbox name | Define function |
| Type | `defineFunction` |
| Category | Functions (new) |
| Role | Statement |

Names a group of statements so they can be run from more than one place. The motivating case is “say hello to this name” written once.

Config:

- Function name, same rules as a variable name.
- Parameter names, zero or more. Default is one parameter when the dialog first opens, and the child can set the count to zero. Names must be unique inside the function and must not collide with each other.

The block has a nested body canvas. Parameters are variables in that body’s scope, available through Use Variable inside the body only. The body can read outer variables the way a loop body can. A Return value plank inside the body is what hands a value back to Call. The body can contain more than one Return; the first one that runs is the one that counts.

When execution reaches Define function, it takes one step, remembers the function, and does not run the body. The body runs only from Call. Defining the same name twice stops the run at the second definition.

The function is available to Call widgets that appear later in the program. A call that sits above the definition stops the run with “this function has not been defined yet”, which keeps the generated code in an order both languages accept without hoisting tricks.

Generated code is the definition at that point in the program:

- JavaScript: `function sayHello(name) { ... }`
- Python: `def say_hello(name):` using the name the child typed. If the name is not a legal identifier in one of the languages, the config validation rejects it, rather than silently rewriting it.

## Call a function

| | |
|---|---|
| Toolbox name | Call function |
| Type | `callFunction` |
| Category | Functions |
| Role | Expression |

Runs a function and produces the value that function returned. It sits in a value slot, the same places as User Input: the right side of Set Variable, a condition, an arithmetic slot, User Output.

Config chooses the function, the same way Use Variable chooses a variable. The block then shows one value slot per parameter, in the parameter order. Filling a slot is required before the project runs; an empty parameter slot stops the run and names the parameter.

Call evaluates the argument slots from left to right, binds them to the parameter variables, and runs the body. It must run that body through `yield*` and forward every step, so the planks inside the function, including Return, each take a turn on the debugger. Running the body inside a plain promise makes Return’s value come back, and the child never sees those planks light up.

When the body finishes, Call’s value is whatever Return stored on the function widget. The body’s scope has already been cleared by then, so the value cannot live only in that scope. Parameter variables disappear. Changes the body made to outer variables remain.

Generated code is the call expression, wherever the slot sits:

- JavaScript: `sayHello(name)`
- Python: `say_hello(name)`

## Return value

| | |
|---|---|
| Toolbox name | Return value |
| Type | `returnValue` |
| Category | Functions |
| Role | Statement |

Ends the function now and sends one value back to the Call that started it. One value slot. The plank takes a step, evaluates the slot, then stops the function.

Planks after it in the function do not run. A loop around it does not take another pass. An if around it does not run the other branch. A loop or a call outside this function keeps going. A return inside a function that was itself called by another function stops only the inner function. The outer call receives the value and continues.

Generated code:

- JavaScript: `return value;`
- Python: `return value`

### Why a returned value is not enough on its own

Call can hand a value back the same way User Input already does: `evaluate()` resolves to a number or some text. That part is small.

The part that does not exist yet is “stop this function now.” A canvas runs every plank and ignores why the plank finished. `Executor.execute` does this, and If, If-Else, While, and Repeat N do the same around their nested canvases:

```ts
for (const widget of this.widgets) {
    yield* widget.execute();
}
```

`yield*` can receive a value when the inner generator completes. This loop throws that value away, then starts the next plank. A Return plank can store its value, and the planks after it still run. If the Return sits inside a loop inside the function, the loop takes another pass.

There is a second trap. `parentExecutor` is the canvas where a block was built. For a loop, that is also the generator waiting on the body. For a function, it is not. The body canvas’s parent is the place Define function was dropped. The generator actually waiting on that body is the Call, which may sit inside some other loop. A signal walked up `parentExecutor` jumps from the function body to the definition’s canvas and never meets the Call, so it cannot stop at the right function.

### How the return signal propagates

Return completes its generator with a signal, `{ type: "return", value }`. The signal rides back through `yield*`, which is the chain of generators that are actually suspended. Each runner looks at it once and either passes it on or swallows it.

| Runner | What it does with `{ type: "return", value }` |
|---|---|
| The canvas the Return plank sits on | Stops the remaining planks and passes the signal up |
| A loop or an if | Stops. A loop does not take another pass. An if does not run the other branch. The signal keeps going up |
| A function | Stores `value` on the function widget, ends its own body, and passes nothing up |
| Main, if no function swallowed it | Ends the run |

The function is the barrier. Nothing outside it sees the signal, so an outer loop and an outer call keep going.

Flow for main canvas, then a loop, then a call, then inside the function a loop, then Return:

1. Return evaluates its slot, yields its step, and completes with the signal.
2. The inner loop’s canvas receives it and stops.
3. The inner loop receives it, skips the rest of its passes, and passes it on.
4. The function’s canvas receives it and stops, so planks after that loop do not run.
5. The function stores the value on its widget and completes with no signal. Leaving the body still clears the scope; the stored value survives that.
6. Call is waiting on that generator, so it receives a normal completion, reads the stored value, and that value becomes the expression result.
7. The outer loop receives a normal completion and takes its next pass.

The same check has to be added everywhere a runner delegates with `yield*`: the shared canvas loop in `Executor.execute`, If, If-Else, While, Repeat N, and any new loop. The function runner is the only one that swallows a return. A future “stop this loop” signal can use the same path and be swallowed by the nearest loop instead. A loop that sees a return must pass it through, not treat it as a break.

Clear the stored value when the call has read it, so the next call does not reuse it.

### Open questions

These are unresolved. They need a decision before or during implementation.

- What does Call produce when the body finishes without running a Return?
- Is Call expression-only, or is there also a statement plank that runs the function and ignores the returned value? “Say hello” does not need the value, and an expression cannot sit directly on the canvas.
- A Return dropped outside any function sends the signal to main and ends the run. Should that plank be allowed there, or rejected when it is dropped?
- Recursion. The body executor has one scope and one active flag. A call from inside the same body starts a second entry and clears the first. A scope per call is not designed. How many nested calls are allowed before the run stops?
- The variable stack follows canvas parents, not who called whom. A function defined on the main canvas and called from inside a loop shows up beside the loop, under Global. Should the stack grow a frame under the call instead?
- Stepping jumps from the Call slot to planks that may be far up the canvas. Nothing scrolls the highlighted plank into view.
- The definition currently looks like If and Repeat N: a wood plank, braces, and an indented body, which reads as “these planks run when the program gets here.” The body does not run there. Should the definition be a collapsible block on the same canvas, or a separate strip above the program? The playground has one canvas today.
- Call’s argument slots have to follow the definition’s parameter list when a parameter is added, removed, or renamed, including in a saved file. No widget’s slots are driven by another widget yet.
- `serializeBodies` only knows If, If-Else, While, and Repeat N. A function body will not round-trip until it has its own case. Same for loading.
- There is no function list. Variables have `getVariableStack()`. Call has nothing equivalent to search when its config opens.
- Drop targets only distinguish a statement from an expression. A definition can be dropped inside a loop or inside its own body. Should either of those be refused?
- A call placed above its definition stops the run, so the generated Python stays in an order both languages accept. Is that the rule we keep, or can JavaScript’s hoisting show through?

## Not in this list

These were considered and left out on purpose. They do not fit the current engine, which is values, decisions, loops, and input/output that generate straight JavaScript and Python.

- Sprites, costumes, and a stage
- A drawing canvas
- Sound
- Timers that animate, beyond the single Wait statement above
