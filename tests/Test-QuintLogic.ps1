# Run from the repository root: powershell -NoProfile -File tests/Test-QuintLogic.ps1
$ErrorActionPreference = 'Stop'
$source = Get-Content -Raw -Encoding UTF8 -LiteralPath (Join-Path $PSScriptRoot '../unity/Runtime/QuintLogic.cs')
Add-Type -TypeDefinition ($source + @'
namespace Radiann.Logic
{
    public static class QuintLogicTests
    {
        public static void Run()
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
            for (int i = 0; i < 5; i++)
            {
                Quint a = (Quint)i;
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
                }
            }
            if (Quint.Wood.Relation(Quint.Fire) != Quint.Fire || Quint.Metal.Overcome() != Quint.Wood)
                throw new System.Exception("named phases failed");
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
            }
        }

        private static void Check(string op, int i, int j, Quint actual, int expected)
        {
            if ((int)actual != expected)
                throw new System.Exception(string.Format("{0} failed at [{1},{2}]", op, i, j));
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
[Radiann.Logic.QuintLogicTests]::Run()
Write-Output 'Passed all 200 quint cases.'
