const { sin, cos, exp } = Math;

// The main ridge, two shoulders and a smaller foreground ridge share a height field.
export function elevation(x: number, z: number) {
  const a = x + .21 * (z - .48) + .038 * sin(z * 14 + x * 5);
  const b = z - .428 - .119 * sin(x * 5 + .62) - .023 * cos(11 * x + z * 4);
  const peaks = .82 * exp(-4.9 * (a - .2) ** 2 - 18 * b * b)
    + .43 * exp(-7 * (a + .63) ** 2 - 26 * (b - .15) ** 2)
    + .35 * exp(-7 * (a - .92) ** 2 - 32 * (b + .035) ** 2);
  const front = .29 * exp(-10 * (z - .85 - .19 * sin(4 * x + 1.9)) ** 2 - 3.9 * (x + .28) ** 2);
  const rock = .97 + .109 * sin(x * 16 + z * 8 + sin(z * 21))
    + .057 * cos(x * 33 + sin(z * 8 + x * 5) * 4) + .021 * sin(x * 67 + z * 71)
    + .011 * cos(z * 136 - x * 126);
  return (peaks + front) * rock + .023 * sin(z * 24 + x * 9 + sin(x * 7) * 2)
    + .014 * cos(x * 32 + z * 29) + .052 * sin(x * 5.4 + z * 3.2);
}
