export function exportToCSV<T extends Record<string, unknown>>(
  data: T[],
  filename: string,
  headers: { key: keyof T; label: string }[]
) {
  const headerRow = headers.map(h => h.label).join(',');
  const rows = data.map(row =>
    headers.map(h => {
      const val = row[h.key];
      const str = String(val ?? '');
      return str.includes(',') ? `"${str}"` : str;
    }).join(',')
  );

  const bom = '\uFEFF'; // UTF-8 BOM for Arabic in Excel
  const csvContent = bom + [headerRow, ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${filename}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat('ar-SA').format(n);
}

export function formatCurrency(n: number): string {
  return new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR' }).format(n);
}

export function formatDate(dateStr: string): string {
  return new Intl.DateTimeFormat('ar-SA', {
    year: 'numeric', month: 'short', day: 'numeric'
  }).format(new Date(dateStr));
}
