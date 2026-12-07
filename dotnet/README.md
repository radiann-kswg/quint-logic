# Radiann.QuintLogic

Five-valued logic over the five phases for plain C# / .NET. `Quint` is an enum in
generating order (`Wood`, `Fire`, `Earth`, `Metal`, `Water` = 0..4) and every operation
is arithmetic mod 5.

What the five values stand for is not fixed by the package. Four attributes with Earth as the
base between them, the four compass directions and the centre, or up / down / left / right and
"no input" are all example readings; the operation tables are the same under any of them.

```csharp
using Radiann.Logic;

Quint.Water.Generate();            // Wood  (X+1)
Quint.Wood.Overcome();             // Earth (X+2)
Quint.Fire.Mirror();               // Metal (4-X)
Quint.Metal.Add(Quint.Earth);      // Wood
Quint.Wood.Relation(Quint.Earth);  // Earth = 2: left overcomes right
Quint.Wood.Prevail(Quint.Metal);   // Metal: the overcoming one of the pair
```

Targets .NET Standard 2.0, so it works on .NET Framework 4.6.1+, .NET Core 2.0+ and .NET 5+.
The source file is shared with the Unity package (`unity/Runtime/QuintLogic.cs`).

MIT License — https://github.com/radiann-kswg/quint-logic
