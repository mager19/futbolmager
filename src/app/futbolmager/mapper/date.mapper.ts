// Convierte una fecha UTC (string o Date) a la hora local de Bogotá (America/Bogota)
export function utcToBogotaLocal(utcDate: string | Date): string {
  const date = typeof utcDate === 'string' ? new Date(utcDate) : utcDate;
  // Intl.DateTimeFormat con zona horaria específica
  return new Intl.DateTimeFormat('es-CO', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'America/Bogota',
  }).format(date);
}
