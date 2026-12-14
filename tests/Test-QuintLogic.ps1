# Run from the repository root: powershell -NoProfile -File tests/Test-QuintLogic.ps1
$ErrorActionPreference = 'Stop'
$source = Get-Content -Raw -Encoding UTF8 -LiteralPath (Join-Path $PSScriptRoot '../unity/Runtime/QuintLogic.cs')
Add-Type -TypeDefinition ($source + @'
namespace RadianN.Logic
{
    public static class QuintLogicTests
    {
        public static int Run()
        {
            int[] generate = { 1, 2, 3, 4, 0 };
            int[] overcome = { 2, 3, 4, 0, 1 };
            int[] overcomeBy = { 3, 4, 0, 1, 2 };
            int[] generatedBy = { 4, 0, 1, 2, 3 };
            int[] mirror = { 4, 3, 2, 1, 0 };
            int[,] add = { { 0, 1, 2, 3, 4 }, { 1, 2, 3, 4, 0 }, { 2, 3, 4, 0, 1 }, { 3, 4, 0, 1, 2 }, { 4, 0, 1, 2, 3 } };
            int[,] relation = { { 0, 1, 2, 3, 4 }, { 4, 0, 1, 2, 3 }, { 3, 4, 0, 1, 2 }, { 2, 3, 4, 0, 1 }, { 1, 2, 3, 4, 0 } };
            int[,] multiply = { { 0, 0, 0, 0, 0 }, { 0, 1, 2, 3, 4 }, { 0, 2, 4, 1, 3 }, { 0, 3, 1, 4, 2 }, { 0, 4, 3, 2, 1 } };
            int[,] min = { { 0, 0, 0, 0, 0 }, { 0, 1, 1, 1, 1 }, { 0, 1, 2, 2, 2 }, { 0, 1, 2, 3, 3 }, { 0, 1, 2, 3, 4 } };
            int[,] max = { { 0, 1, 2, 3, 4 }, { 1, 1, 2, 3, 4 }, { 2, 2, 2, 3, 4 }, { 3, 3, 3, 3, 4 }, { 4, 4, 4, 4, 4 } };
            int[,] prevail = { { 0, 1, 0, 3, 0 }, { 1, 1, 2, 1, 4 }, { 0, 2, 2, 3, 2 }, { 3, 1, 3, 3, 4 }, { 0, 4, 2, 4, 4 } };
            int[,] succumb = { { 0, 0, 2, 0, 4 }, { 0, 1, 1, 3, 1 }, { 2, 1, 2, 2, 4 }, { 0, 3, 2, 3, 3 }, { 4, 1, 4, 3, 4 } };
            int[] negate = { 0, 4, 3, 2, 1 };
            int[,] nand = { { 4, 4, 4, 4, 4 }, { 4, 3, 3, 3, 3 }, { 4, 3, 2, 2, 2 }, { 4, 3, 2, 1, 1 }, { 4, 3, 2, 1, 0 } };
            int[,] nor = { { 4, 3, 2, 1, 0 }, { 3, 3, 2, 1, 0 }, { 2, 2, 2, 1, 0 }, { 1, 1, 1, 1, 0 }, { 0, 0, 0, 0, 0 } };
            int[,] xor = { { 0, 1, 2, 3, 4 }, { 1, 1, 2, 3, 3 }, { 2, 2, 2, 2, 2 }, { 3, 3, 2, 1, 1 }, { 4, 3, 2, 1, 0 } };
            int[,] xnor = { { 4, 3, 2, 1, 0 }, { 3, 3, 2, 1, 1 }, { 2, 2, 2, 2, 2 }, { 1, 1, 2, 3, 3 }, { 0, 1, 2, 3, 4 } };
            int[,] implies = { { 4, 4, 4, 4, 4 }, { 3, 3, 3, 3, 4 }, { 2, 2, 2, 3, 4 }, { 1, 1, 2, 3, 4 }, { 0, 1, 2, 3, 4 } };
            int[,] impliesLukasiewicz = { { 4, 4, 4, 4, 4 }, { 3, 4, 4, 4, 4 }, { 2, 3, 4, 4, 4 }, { 1, 2, 3, 4, 4 }, { 0, 1, 2, 3, 4 } };
            int[,] impliesGodel = { { 4, 4, 4, 4, 4 }, { 0, 4, 4, 4, 4 }, { 0, 1, 4, 4, 4 }, { 0, 1, 2, 4, 4 }, { 0, 1, 2, 3, 4 } };
            int[,] impliesSugihara = { { 4, 4, 4, 4, 4 }, { 0, 3, 3, 3, 4 }, { 0, 1, 2, 3, 4 }, { 0, 1, 1, 3, 4 }, { 0, 0, 0, 0, 4 } };
            int[,] andLukasiewicz = { { 0, 0, 0, 0, 0 }, { 0, 0, 0, 0, 1 }, { 0, 0, 0, 1, 2 }, { 0, 0, 1, 2, 3 }, { 0, 1, 2, 3, 4 } };
            int[,] orLukasiewicz = { { 0, 1, 2, 3, 4 }, { 1, 2, 3, 4, 4 }, { 2, 3, 4, 4, 4 }, { 3, 4, 4, 4, 4 }, { 4, 4, 4, 4, 4 } };
            int[,] andWeak = { { 0, 0, 2, 0, 0 }, { 0, 1, 2, 1, 1 }, { 2, 2, 2, 2, 2 }, { 0, 1, 2, 3, 3 }, { 0, 1, 2, 3, 4 } };
            int[,] orWeak = { { 0, 1, 2, 3, 4 }, { 1, 1, 2, 3, 4 }, { 2, 2, 2, 2, 2 }, { 3, 3, 2, 3, 4 }, { 4, 4, 2, 4, 4 } };
            int[,] subtract = { { 0, 4, 3, 2, 1 }, { 1, 0, 4, 3, 2 }, { 2, 1, 0, 4, 3 }, { 3, 2, 1, 0, 4 }, { 4, 3, 2, 1, 0 } };
            // Divide: columns are the divisors 1 to 4.
            int[,] divide = { { 0, 0, 0, 0 }, { 1, 3, 2, 4 }, { 2, 1, 4, 3 }, { 3, 4, 1, 2 }, { 4, 2, 3, 1 } };
            int[] inverse = { 1, 3, 2, 4 };
            for (int i = 0; i < 5; i++)
            {
                Quint a = (Quint)i;
                Check("Not", i, -1, a.Not(), mirror[i]);
                Check("Negate", i, -1, a.Negate(), negate[i]);
                if (i > 0) Check("Inverse", i, -1, a.Inverse(), inverse[i - 1]);
                Check("Generate", i, -1, a.Generate(), generate[i]);
                Check("Overcome", i, -1, a.Overcome(), overcome[i]);
                Check("OvercomeBy", i, -1, a.OvercomeBy(), overcomeBy[i]);
                Check("GeneratedBy", i, -1, a.GeneratedBy(), generatedBy[i]);
                Check("Mirror", i, -1, a.Mirror(), mirror[i]);
                for (int j = 0; j < 5; j++)
                {
                    Quint b = (Quint)j;
                    Check("Add", i, j, a.Add(b), add[i, j]);
                    Check("Relation", i, j, a.Relation(b), relation[i, j]);
                    Check("Multiply", i, j, a.Multiply(b), multiply[i, j]);
                    Check("Min", i, j, a.Min(b), min[i, j]);
                    Check("Max", i, j, a.Max(b), max[i, j]);
                    Check("Prevail", i, j, a.Prevail(b), prevail[i, j]);
                    Check("Succumb", i, j, a.Succumb(b), succumb[i, j]);
                    Check("And", i, j, a.And(b), min[i, j]);
                    Check("Or", i, j, a.Or(b), max[i, j]);
                    Check("Nand", i, j, a.Nand(b), nand[i, j]);
                    Check("Nor", i, j, a.Nor(b), nor[i, j]);
                    Check("Xor", i, j, a.Xor(b), xor[i, j]);
                    Check("Xnor", i, j, a.Xnor(b), xnor[i, j]);
                    Check("Implies", i, j, a.Implies(b), implies[i, j]);
                    Check("ImpliesLukasiewicz", i, j, a.ImpliesLukasiewicz(b), impliesLukasiewicz[i, j]);
                    Check("ImpliesGodel", i, j, a.ImpliesGodel(b), impliesGodel[i, j]);
                    Check("ImpliesSugihara", i, j, a.ImpliesSugihara(b), impliesSugihara[i, j]);
                    Check("AndLukasiewicz", i, j, a.AndLukasiewicz(b), andLukasiewicz[i, j]);
                    Check("OrLukasiewicz", i, j, a.OrLukasiewicz(b), orLukasiewicz[i, j]);
                    Check("AndWeak", i, j, a.AndWeak(b), andWeak[i, j]);
                    Check("OrWeak", i, j, a.OrWeak(b), orWeak[i, j]);
                    Check("Subtract", i, j, a.Subtract(b), subtract[i, j]);
                    if (j > 0) Check("Divide", i, j, a.Divide(b), divide[i, j - 1]);
                    // Median with a constant third value is Min or Max; the middle argument can be anywhere.
                    Check("Median Wood", i, j, a.Median(b, Quint.Wood), min[i, j]);
                    Check("Median Water", i, j, a.Median(Quint.Water, b), max[i, j]);
                    Check("Median same", i, j, a.Median(b, b), j);
                }
            }
            if (Quint.Wood.Relation(Quint.Fire) != Quint.Fire || Quint.Metal.Overcome() != Quint.Wood)
                throw new System.Exception("named phases failed");
            Quint[] ferreira = { QuintTruth.False, QuintTruth.Unknown, QuintTruth.Inconsistent, QuintTruth.Known, QuintTruth.True };
            for (int i = 0; i < 5; i++)
                if ((int)ferreira[i] != i) throw new System.Exception("Ferreira names failed");
            if (QuintTruth.True.Not() != QuintTruth.False || Quint.Water.ToString() != "Water")
                throw new System.Exception("Ferreira names failed");
            int tables = count;
            foreach (int bad in new[] { -1, 5 })
            {
                Rejects(delegate { ((Quint)bad).Generate(); });
                Rejects(delegate { ((Quint)bad).Mirror(); });
                Rejects(delegate { ((Quint)bad).Add(Quint.Wood); });
                Rejects(delegate { Quint.Wood.Add((Quint)bad); });
                Rejects(delegate { Quint.Wood.Relation((Quint)bad); });
                Rejects(delegate { Quint.Wood.Multiply((Quint)bad); });
                Rejects(delegate { Quint.Wood.Min((Quint)bad); });
                Rejects(delegate { ((Quint)bad).Max(Quint.Wood); });
                Rejects(delegate { ((Quint)bad).Prevail(Quint.Wood); });
                Rejects(delegate { Quint.Wood.Succumb((Quint)bad); });
                Rejects(delegate { ((Quint)bad).Not(); });
                Rejects(delegate { ((Quint)bad).Negate(); });
                Rejects(delegate { ((Quint)bad).Inverse(); });
                Rejects(delegate { Quint.Fire.And((Quint)bad); });
                Rejects(delegate { ((Quint)bad).Or(Quint.Fire); });
                Rejects(delegate { Quint.Fire.Nand((Quint)bad); });
                Rejects(delegate { ((Quint)bad).Nor(Quint.Fire); });
                Rejects(delegate { Quint.Fire.Xor((Quint)bad); });
                Rejects(delegate { ((Quint)bad).Xnor(Quint.Fire); });
                Rejects(delegate { Quint.Fire.Implies((Quint)bad); });
                Rejects(delegate { ((Quint)bad).ImpliesLukasiewicz(Quint.Fire); });
                Rejects(delegate { Quint.Fire.ImpliesGodel((Quint)bad); });
                Rejects(delegate { ((Quint)bad).ImpliesSugihara(Quint.Fire); });
                Rejects(delegate { Quint.Fire.ImpliesSugihara((Quint)bad); });
                Rejects(delegate { ((Quint)bad).AndLukasiewicz(Quint.Fire); });
                Rejects(delegate { Quint.Fire.OrLukasiewicz((Quint)bad); });
                Rejects(delegate { Quint.Earth.AndWeak((Quint)bad); });
                Rejects(delegate { ((Quint)bad).OrWeak(Quint.Earth); });
                Rejects(delegate { Quint.Fire.Median(Quint.Fire, (Quint)bad); });
                Rejects(delegate { Quint.Fire.Subtract((Quint)bad); });
                Rejects(delegate { ((Quint)bad).Divide(Quint.Fire); });
                Rejects(delegate { Quint.Fire.Divide((Quint)bad); });
            }
            for (int i = 0; i < 5; i++) DividesByZero(delegate { ((Quint)i).Divide(Quint.Wood); });
            DividesByZero(delegate { Quint.Wood.Inverse(); });
            return tables;
        }

        private static int count;

        private static void Check(string op, int i, int j, Quint actual, int expected)
        {
            count++;
            if ((int)actual != expected)
                throw new System.Exception(string.Format("{0} failed at [{1},{2}]", op, i, j));
        }

        private static void DividesByZero(System.Action action)
        {
            try { action(); }
            catch (System.DivideByZeroException) { return; }
            throw new System.Exception("A division by Wood (0) was accepted");
        }

        private static void Rejects(System.Action action)
        {
            try { action(); }
            catch (System.ArgumentOutOfRangeException) { return; }
            throw new System.Exception("An out-of-range value was accepted");
        }
    }
}
'@) -Language CSharp
$count = [RadianN.Logic.QuintLogicTests]::Run()
Write-Output "Passed all $count quint cases."
# The cheatsheat examples (C#) in a child process: they load QuintLogic.cs again, which Add-Type can't do twice in one session.
powershell -NoProfile -File (Join-Path $PSScriptRoot '../cheatsheat/tests/Test-QuintRadix.ps1')
if ($LASTEXITCODE -ne 0) { throw 'cheatsheat C# tests failed' }
