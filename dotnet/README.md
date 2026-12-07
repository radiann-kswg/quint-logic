# Radiann.QuintLogic

Five-valued logic over the five phases for plain C# / .NET. `Quint` is an enum in
generating order (`Wood`, `Fire`, `Earth`, `Metal`, `Water` = 0..4) and every operation
is arithmetic mod 5.

What the five values stand for is not fixed by the package. Four attributes with Earth as the
base between them, the four compass directions and the centre, or up / down / left / right and
"no input" are all example readings; the operation tables are the same under any of them.
Another reading takes the truth values of an earlier five-valued logic (U. Ferreira, 2004: ff, uu, ii,
kk, tt); `QuintTruth.False`, `Unknown`, `Inconsistent`, `Known` and `True` are constants for
`Wood` to `Water` under that reading. They live outside the enum so that `ToString()` keeps the phase names.

```csharp
using Radiann.Logic;

Quint.Water.Generate();            // Wood  (X+1)
Quint.Wood.Overcome();             // Earth (X+2)
Quint.Fire.Mirror();               // Metal (4-X)
Quint.Metal.Add(Quint.Earth);      // Wood
Quint.Wood.Relation(Quint.Earth);  // Earth = 2: left overcomes right
Quint.Wood.Prevail(Quint.Metal);   // Metal: the overcoming one of the pair
Quint.Metal.Nand(Quint.Fire);      // Metal: Not(And) on the order 0 < 1 < 2 < 3 < 4
Quint.Metal.Divide(Quint.Earth);   // Water: 3 / 2 = 4 (mod 5)
```

Besides the five-phase operations there is a chain logic on the numeric order (`Not`, `And`, `Or`,
`Nand`, `Nor`, `Xor`, `Xnor`, `Implies`, the Lukasiewicz and Goedel connectives, `AndWeak` / `OrWeak`,
`Median`) and the field operations that exist because 5 is prime (`Negate`, `Subtract`, `Inverse`,
`Divide`; dividing by `Wood` throws `DivideByZeroException`). Every table is in `docs/OPERATIONS.md`
of the repository.

Targets .NET Standard 2.0, so it works on .NET Framework 4.6.1+, .NET Core 2.0+ and .NET 5+.
The source file is shared with the Unity package (`unity/Runtime/QuintLogic.cs`).

MIT License — https://github.com/radiann-kswg/quint-logic
