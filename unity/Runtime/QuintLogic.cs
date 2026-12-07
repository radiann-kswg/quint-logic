namespace Radiann.Logic
{
    /// <summary>The five phases in generating order. All operations are arithmetic mod 5.</summary>
    public enum Quint
    {
        Wood = 0,
        Fire = 1,
        Earth = 2,
        Metal = 3,
        Water = 4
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
    }
}
