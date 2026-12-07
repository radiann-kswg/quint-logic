# RadianN.QuintLogic

Five-valued logic on the values 0..4 for plain C# / .NET: a chain logic on the order
0 < 1 < 2 < 3 < 4 (`Not`, `And`, `Or`, `Nand`, `Nor`, `Xor`, `Xnor`, `Implies`, the Lukasiewicz,
Goedel and Sugihara connectives, `AndWeak` / `OrWeak`, `Median`) and the field operations that exist
because 5 is prime (`Add`, `Subtract`, `Negate`, `Multiply`, `Inverse`, `Divide`).

What the five values stand for is not fixed by the package; every name is one reading of the
same values. `QuintTruth.False`, `Unknown`, `Inconsistent`, `Known` and `True` (0..4) take the
truth values of an earlier five-valued logic (U. Ferreira, 2004: ff, uu, ii, kk, tt). The enum
`Quint` itself is named after the five phases in generating order (`Wood`, `Fire`, `Earth`,
`Metal`, `Water` = 0..4); four attributes with Earth as the base between them, the four compass
directions and the centre, or up / down / left / right and "no input" are further readings.
The `QuintTruth` constants live outside the enum, so `ToString()` returns the phase names.

```csharp
using RadianN.Logic;

QuintTruth.Known.And(QuintTruth.Unknown); // Fire  = 1 (Unknown): the smaller one
Quint.Metal.Nand(Quint.Fire);      // Metal = 3: Not(And) on the order 0 < 1 < 2 < 3 < 4
Quint.Water.Implies(Quint.Earth);  // Earth = 2: Or(Not(a), b)
Quint.Metal.Add(Quint.Earth);      // Wood  = 0: 3 + 2 (mod 5)
Quint.Metal.Divide(Quint.Earth);   // Water = 4: 3 / 2 (mod 5)
Quint.Fire.Mirror();               // Metal = 3: 4 - x, the same as Not
Quint.Water.Generate();            // Wood  = 0: x + 1 on the ring
Quint.Wood.Relation(Quint.Earth);  // Earth = 2: left overcomes right
Quint.Wood.Prevail(Quint.Metal);   // Metal = 3: the overcoming one of the pair
```

Besides the chain logic and the field operations there are the ring operations named after the
five phases (`Generate`, `Overcome`, `OvercomeBy`, `GeneratedBy`, `Relation`, `Prevail`, `Succumb`),
which depend only on how many steps apart two values are on the ring x -> x + 1. Dividing by
`Wood` (0) throws `DivideByZeroException`. Every table is in `docs/OPERATIONS.md` of the repository.

Targets .NET Standard 2.0, so it works on .NET Framework 4.6.1+, .NET Core 2.0+ and .NET 5+.
The source file is shared with the Unity package (`unity/Runtime/QuintLogic.cs`).

MIT License — https://github.com/radiann-kswg/quint-logic
