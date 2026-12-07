namespace RadianN.Logic
{
    /// <summary>The five values 0..4 of the logic. The member names are the five phases in generating order, one reading of the values.</summary>
    public enum Quint
    {
        Wood = 0,
        Fire = 1,
        Earth = 2,
        Metal = 3,
        Water = 4
    }

    /// <summary>
    /// Names of the five values in an earlier five-valued logic (U. Ferreira, 2004: ff, uu, ii, kk, tt).
    /// One example reading; the values are the same as the phases. Kept out of the enum so that
    /// Quint.ToString() still gives the phase names.
    /// </summary>
    public static class QuintTruth
    {
        public const Quint False = Quint.Wood;
        public const Quint Unknown = Quint.Fire;
        public const Quint Inconsistent = Quint.Earth;
        public const Quint Known = Quint.Metal;
        public const Quint True = Quint.Water;
    }

    public static class QuintLogic
    {
        private static int Check(Quint value, string name)
        {
            int x = (int)value;
            if (x < 0 || x > 4) throw new System.ArgumentOutOfRangeException(name);
            return x;
        }

        /// <summary>The phase this one generates (X+1).</summary>
        public static Quint Generate(this Quint value) { return (Quint)((Check(value, "value") + 1) % 5); }
        /// <summary>The phase this one overcomes (X+2).</summary>
        public static Quint Overcome(this Quint value) { return (Quint)((Check(value, "value") + 2) % 5); }
        /// <summary>The phase that overcomes this one (X+3).</summary>
        public static Quint OvercomeBy(this Quint value) { return (Quint)((Check(value, "value") + 3) % 5); }
        /// <summary>The phase that generates this one (X+4).</summary>
        public static Quint GeneratedBy(this Quint value) { return (Quint)((Check(value, "value") + 4) % 5); }
        /// <summary>Reflection about Earth (4-X): swaps Wood with Water and Fire with Metal.</summary>
        public static Quint Mirror(this Quint value) { return (Quint)(4 - Check(value, "value")); }

        public static Quint Add(this Quint left, Quint right)
        {
            return (Quint)((Check(left, "left") + Check(right, "right")) % 5);
        }
        /// <summary>
        /// right - left: Wood = same phase, Fire = left generates right, Earth = left overcomes right,
        /// Metal = right overcomes left, Water = right generates left.
        /// </summary>
        public static Quint Relation(this Quint left, Quint right)
        {
            return (Quint)((Check(right, "right") - Check(left, "left") + 5) % 5);
        }
        public static Quint Multiply(this Quint left, Quint right)
        {
            return (Quint)((Check(left, "left") * Check(right, "right")) % 5);
        }
        /// <summary>Smaller by the numeric order 0..4, which carries no five-phase meaning.</summary>
        public static Quint Min(this Quint left, Quint right)
        {
            return (Quint)System.Math.Min(Check(left, "left"), Check(right, "right"));
        }
        /// <summary>Larger by the numeric order 0..4, which carries no five-phase meaning.</summary>
        public static Quint Max(this Quint left, Quint right)
        {
            return (Quint)System.Math.Max(Check(left, "left"), Check(right, "right"));
        }
        /// <summary>
        /// The phase that prevails by the five-phase relation: the overcoming one of an overcoming pair,
        /// the generated one of a generating pair, or the phase itself when both are the same.
        /// </summary>
        public static Quint Prevail(this Quint left, Quint right)
        {
            return (int)left.Relation(right) % 2 == 1 ? right : left;
        }
        /// <summary>The other one of the pair: the phase that does not prevail.</summary>
        public static Quint Succumb(this Quint left, Quint right)
        {
            return (int)left.Relation(right) % 2 == 1 ? left : right;
        }

        // Chain logic: the numeric order Wood < Fire < Earth < Metal < Water read as degrees from false to true.
        // Tables: docs/OPERATIONS.md.

        /// <summary>Same as Mirror: negation on the numeric order.</summary>
        public static Quint Not(this Quint value) { return value.Mirror(); }
        /// <summary>Same as Min: conjunction on the numeric order.</summary>
        public static Quint And(this Quint left, Quint right) { return left.Min(right); }
        /// <summary>Same as Max: disjunction on the numeric order.</summary>
        public static Quint Or(this Quint left, Quint right) { return left.Max(right); }
        public static Quint Nand(this Quint left, Quint right) { return left.Min(right).Mirror(); }
        public static Quint Nor(this Quint left, Quint right) { return left.Max(right).Mirror(); }
        public static Quint Xor(this Quint left, Quint right)
        {
            return left.Min(right.Mirror()).Max(left.Mirror().Min(right));
        }
        public static Quint Xnor(this Quint left, Quint right) { return left.Xor(right).Mirror(); }
        /// <summary>Kleene (material) implication: Not(left) Or right.</summary>
        public static Quint Implies(this Quint left, Quint right) { return left.Mirror().Max(right); }
        /// <summary>Lukasiewicz implication: min(4, 4 - left + right).</summary>
        public static Quint ImpliesLukasiewicz(this Quint left, Quint right)
        {
            return (Quint)System.Math.Min(4, 4 - Check(left, "left") + Check(right, "right"));
        }
        /// <summary>Lukasiewicz strong conjunction: max(0, left + right - 4).</summary>
        public static Quint AndLukasiewicz(this Quint left, Quint right)
        {
            return (Quint)System.Math.Max(0, Check(left, "left") + Check(right, "right") - 4);
        }
        /// <summary>Lukasiewicz strong disjunction: addition that stops at 4.</summary>
        public static Quint OrLukasiewicz(this Quint left, Quint right)
        {
            return (Quint)System.Math.Min(4, Check(left, "left") + Check(right, "right"));
        }
        /// <summary>Goedel implication: Water when left is at most right, otherwise right.</summary>
        public static Quint ImpliesGodel(this Quint left, Quint right)
        {
            return Check(left, "left") <= Check(right, "right") ? Quint.Water : right;
        }
        /// <summary>
        /// Implication of the five-element Sugihara chain (-2..2 counted as 0..4), the matrix of RM:
        /// Not(left) Or right when left is at most right, otherwise Not(left) And right.
        /// </summary>
        public static Quint ImpliesSugihara(this Quint left, Quint right)
        {
            return Check(left, "left") <= Check(right, "right") ? left.Mirror().Max(right) : left.Mirror().Min(right);
        }
        /// <summary>Weak conjunction: Earth if either side is Earth, otherwise Min.</summary>
        public static Quint AndWeak(this Quint left, Quint right)
        {
            Quint min = left.Min(right);
            return left == Quint.Earth || right == Quint.Earth ? Quint.Earth : min;
        }
        /// <summary>Weak disjunction: Earth if either side is Earth, otherwise Max.</summary>
        public static Quint OrWeak(this Quint left, Quint right)
        {
            Quint max = left.Max(right);
            return left == Quint.Earth || right == Quint.Earth ? Quint.Earth : max;
        }
        /// <summary>The middle of three values by the numeric order.</summary>
        public static Quint Median(this Quint a, Quint b, Quint c)
        {
            return a.Min(b).Max(a.Max(b).Min(c));
        }

        // Field operations: 5 is prime, so every phase except Wood (0) has a multiplicative inverse.

        /// <summary>Additive inverse (5 - X): swaps Fire with Water and Earth with Metal.</summary>
        public static Quint Negate(this Quint value) { return (Quint)((5 - Check(value, "value")) % 5); }
        /// <summary>left - right, which is right.Relation(left).</summary>
        public static Quint Subtract(this Quint left, Quint right)
        {
            return (Quint)((Check(left, "left") - Check(right, "right") + 5) % 5);
        }
        /// <summary>Multiplicative inverse. Wood (0) has none.</summary>
        public static Quint Inverse(this Quint value)
        {
            int x = Check(value, "value");
            if (x == 0) throw new System.DivideByZeroException();
            return (Quint)(x * x * x % 5);
        }
        public static Quint Divide(this Quint left, Quint right)
        {
            return (Quint)(Check(left, "left") * (int)right.Inverse() % 5);
        }
    }
}
