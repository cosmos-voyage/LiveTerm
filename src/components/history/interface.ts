import { CommandOutput } from '../../utils/html';

export interface History {
  id: number;
  date: Date;
  command: string;
  output: CommandOutput;
}
