export interface FootballResponse {
  filters: Filters;
  resultSet: ResultSet;
  matches: Match[];
}

export interface Filters {
  dateFrom: Date;
  dateTo: Date;
  permission: string;
}

export interface Match {
  area: Area;
  competition: Competition;
  season: Season;
  id: number;
  utcDate: Date;
  status: Status;
  matchday: number;
  stage: Stage;
  group: null;
  lastUpdated: Date;
  homeTeam: Team;
  awayTeam: Team;
  score: Score;
  odds: Odds;
  referees: any[];
}

export interface Area {
  id: number;
  name: AreaName;
  code: AreaCode;
  flag: string;
}

export enum AreaCode {
  Bra = 'BRA',
  Eng = 'ENG',
  Eur = 'EUR',
}

export enum AreaName {
  Brazil = 'Brazil',
  England = 'England',
  Europe = 'Europe',
}

export interface Team {
  id: number;
  name: string;
  shortName: string;
  tla: string;
  crest: string;
}

export interface Competition {
  id: number;
  name: CompetitionName;
  code: CompetitionCode;
  type: Type;
  emblem: string;
}

export enum CompetitionCode {
  BSA = 'BSA',
  Cl = 'CL',
  Elc = 'ELC',
}

export enum CompetitionName {
  CampeonatoBrasileiroSérieA = 'Campeonato Brasileiro Série A',
  Championship = 'Championship',
  UEFAChampionsLeague = 'UEFA Champions League',
}

export enum Type {
  Cup = 'CUP',
  League = 'LEAGUE',
}

export interface Odds {
  msg: Msg;
}

export enum Msg {
  ActivateOddsPackageInUserPanelToRetrieveOdds = 'Activate Odds-Package in User-Panel to retrieve odds.',
}

export interface Score {
  winner: null;
  duration: Duration;
  fullTime: Time;
  halfTime: Time;
}

export enum Duration {
  Regular = 'REGULAR',
}

export interface Time {
  home: null;
  away: null;
}

export interface Season {
  id: number;
  startDate: Date;
  endDate: Date;
  currentMatchday: number;
  winner: null;
}

export enum Stage {
  LeagueStage = 'LEAGUE_STAGE',
  RegularSeason = 'REGULAR_SEASON',
}

export enum Status {
  Timed = 'TIMED',
}

export interface ResultSet {
  count: number;
  competitions: string;
  first: Date;
  last: Date;
  played: number;
}
