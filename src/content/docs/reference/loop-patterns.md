---
title: Loop patterns
description: Choose a loop for digit processing, running totals or repeated values.
---

| Task | Pattern | Stop when |
| --- | --- | --- |
| Visit each digit | `for digit in str(number)` | There are no digits left |
| Add values until a marker | `for value in values` with `break` | A marker appears or the list ends |
| Detect a cycle | `while number not in seen` | A number repeats |

## Stop on zero

A special input that ends a loop is called a **sentinel**. Here the zero stops the loop before it reaches 99.

```python
values = [5, -2, 10, -6, 0, 99]
positive = 0
negative = 0

for value in values:
    if value == 0:
        break
    if value > 0:
        positive += value
    else:
        negative += value

print(positive, negative)
```

The output is `15 -8`. Replace `break` with `continue` to skip the zero and include 99. The output becomes `114 -8`.

## Track repeated values

A set remembers distinct values. Check membership before adding the current value.

```python
seen = set()
for number in [4, 16, 37, 4]:
    if number in seen:
        print(number)
        break
    seen.add(number)
```

This prints `4`. The [happy number guide](/guides/happy-numbers/) uses the same check to stop a repeating calculation.
