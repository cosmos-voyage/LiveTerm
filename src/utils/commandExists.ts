import * as bin from './bin';
import { isCommandAvailable } from './bin/availability';

export const commandExists = (command: string) => {
  const name = command.split(' ')[0].toLowerCase();
  if (name === 'clear') {
    return true;
  }
  return Object.keys(bin).indexOf(name) !== -1 && isCommandAvailable(name);
};
