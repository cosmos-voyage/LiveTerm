import * as bin from './bin';
import { isCommandAvailable } from './bin/availability';

export const handleTabCompletion = (
  command: string,
  setCommand: React.Dispatch<React.SetStateAction<string>>,
) => {
  const commands = Object.keys(bin).filter(
    (entry) => isCommandAvailable(entry) && entry.startsWith(command),
  );

  if (commands.length === 1) {
    setCommand(commands[0]);
  }
};
