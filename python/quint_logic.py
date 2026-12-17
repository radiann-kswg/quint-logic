"""5 値論理と剰余演算。演算表は docs/OPERATIONS.md を参照。"""

import builtins as _builtins

FALSE, UNKNOWN, INCONSISTENT, KNOWN, TRUE = range(5)
WOOD, FIRE, EARTH, METAL, WATER = range(5)


def _value(x):
    if type(x) is not int:
        raise TypeError("expected an integer")
    if not 0 <= x <= 4:
        raise ValueError("expected 0..4")
    return x


def min(a, b):
    return _builtins.min(_value(a), _value(b))


def max(a, b):
    return _builtins.max(_value(a), _value(b))


def not_(x):
    return 4 - _value(x)


mirror = not_
and_ = min
or_ = max


def xor(a, b):
    return max(min(a, not_(b)), min(not_(a), b))


def nand(a, b):
    return not_(and_(a, b))


def nor(a, b):
    return not_(or_(a, b))


def xnor(a, b):
    return not_(xor(a, b))


def implies(a, b):
    return or_(not_(a), b)


def implies_lukasiewicz(a, b):
    return _builtins.min(4, 4 - _value(a) + _value(b))


def and_lukasiewicz(a, b):
    return _builtins.max(0, _value(a) + _value(b) - 4)


def or_lukasiewicz(a, b):
    return _builtins.min(4, _value(a) + _value(b))


def implies_godel(a, b):
    return 4 if _value(a) <= _value(b) else b


def implies_sugihara(a, b):
    op = max if _value(a) <= _value(b) else min
    return op(not_(a), b)


def and_weak(a, b):
    return 2 if 2 in (_value(a), _value(b)) else min(a, b)


def or_weak(a, b):
    return 2 if 2 in (_value(a), _value(b)) else max(a, b)


def median(a, b, c):
    return sorted((a, b, c), key=_value)[1]


def add(a, b):
    return (_value(a) + _value(b)) % 5


def subtract(a, b):
    return (_value(a) - _value(b)) % 5


def negate(x):
    return -_value(x) % 5


def multiply(a, b):
    return (_value(a) * _value(b)) % 5


def inverse(x):
    if _value(x) == 0:
        raise ZeroDivisionError("0 has no inverse")
    return pow(x, -1, 5)


def divide(a, b):
    return _value(a) * inverse(b) % 5


def relation(a, b):
    return subtract(b, a)


# 五行の名前による読み方
def generate(x):
    return add(x, 1)


def overcome(x):
    return add(x, 2)


def overcome_by(x):
    return subtract(x, 2)


def generated_by(x):
    return subtract(x, 1)


def prevail(a, b):
    return b if relation(a, b) % 2 else a


def succumb(a, b):
    return a if relation(a, b) % 2 else b
