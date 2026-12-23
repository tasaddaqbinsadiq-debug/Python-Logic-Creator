---
title: Happy numbers
description: Trace a while loop and use a set to catch a repeating sequence.
---

A positive integer is **happy** if repeatedly adding the squares of its digits eventually gives 1.

## Start with a trace

| Current number | Squares | Next number |
| ---: | --- | ---: |
| 19 | 1² + 9² | 82 |
| 82 | 8² + 2² | 68 |
| 68 | 6² + 8² | 100 |
| 100 | 1² + 0² + 0² | 1 |

Now start with 2.

```text
2 → 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4
```

The second 4 leads to 16 again. From there, every step repeats. A loop that waits only for 1 would run forever.

## Remember each number

Save this as `happy.py` and run `python happy.py`.

```python
def is_happy(number):
    if number < 1:
        return False

    seen = set()
    while number != 1 and number not in seen:
        seen.add(number)
        total = 0
        for digit in str(number):
            total += int(digit) ** 2
        number = total

    return number == 1


print(is_happy(19))
print(is_happy(2))
```

The program prints `True` and then `False`. The inner loop visits digits. The outer loop visits numbers. Resetting `total` inside the outer loop keeps the previous number's squares out of the next calculation.

## Check the stopping conditions

Try `is_happy(1)` and `is_happy(10)`. Both return `True`, but only the second call enters the loop. Try `is_happy(0)` to check the input guard.

For another loop that stops on a special value, see [adding positive and negative numbers](/reference/loop-patterns/#stop-on-zero).
