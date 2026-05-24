export function formatKes(amountCents: number): string {
  return `KES ${(amountCents / 100).toLocaleString('en-KE', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

