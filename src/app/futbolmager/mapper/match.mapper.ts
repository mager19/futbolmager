import { Match } from '../interfaces/football.interfaces';
import { ItemMatch } from '../interfaces/match.interface';

export class MatchMapper {
  static mapMatchItem(item: Match): ItemMatch {
    return {
      competition: item.competition.name,
      id: item.id,
      homeTeam: item.homeTeam.name,
      awayTeam: item.awayTeam.name,
      utcDate: this.utcToBogotaLocal(item.utcDate),
      flag: item.competition.emblem ? item.competition.emblem : '',
    };
  }

  static mapMatchItemsToArray(items: Match[]): ItemMatch[] {
    return items.map((item) => MatchMapper.mapMatchItem(item));
  }

  static utcToBogotaLocal(utcDate: string | Date): string {
    const date = typeof utcDate === 'string' ? new Date(utcDate) : utcDate;
    // Intl.DateTimeFormat con zona horaria específica
    return new Intl.DateTimeFormat('es-CO', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'America/Bogota',
    }).format(date);
  }
}
