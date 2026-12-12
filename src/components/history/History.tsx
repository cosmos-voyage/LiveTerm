import React from 'react';
import { isTrustedHtml } from '../../utils/html';
import { History as HistoryInterface } from './interface';
import { Ps1 } from '../Ps1';

export const History: React.FC<{ history: Array<HistoryInterface> }> = ({
  history,
}) => {
  return (
    <>
      {history.map((entry: HistoryInterface, index: number) => (
        <div key={entry.command + index}>
          <div className="flex flex-row space-x-2">
            <div className="flex-shrink">
              <Ps1 />
            </div>

            <div className="flex-grow">{entry.command}</div>
          </div>

          {/* Site-authored HTML keeps its links. All other output is text. */}
          {isTrustedHtml(entry.output) ? (
            <p
              className="whitespace-pre-wrap mb-2"
              style={{ lineHeight: 'normal' }}
              dangerouslySetInnerHTML={{ __html: entry.output.html }}
            />
          ) : (
            <p
              className="whitespace-pre-wrap mb-2"
              style={{ lineHeight: 'normal' }}
            >
              {entry.output}
            </p>
          )}
        </div>
      ))}
    </>
  );
};

export default History;
