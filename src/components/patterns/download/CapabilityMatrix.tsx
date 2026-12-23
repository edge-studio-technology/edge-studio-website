import { Check, Minus } from 'lucide-react';
import {
  capabilityRows,
  externalLinks,
  landingCopy,
  platformCards,
  type PlatformId,
} from '../../../constants/landing';
import { CardLink } from './PlatformCard';

const columns: Array<{ id: PlatformId; name: string }> = [
  { id: 'pi', name: platformCards.pi.name },
  { id: 'mac', name: platformCards.mac.name },
  { id: 'windows', name: platformCards.windows.name },
];

export function CapabilityMatrix() {
  return (
    <div className="relative z-10 mt-16">
      <h3 id="capabilities-title" className="type-title text-core-white">
        {landingCopy.capabilitiesTitle}
      </h3>
      <p data-pi-ok="" className="mt-2 max-w-2xl text-sm text-inverse-muted">
        {landingCopy.capabilitiesText}
      </p>
      <div className="mt-6 overflow-x-auto rounded-soft border border-inverse-line bg-core-black">
        <table
          aria-labelledby="capabilities-title"
          className="w-full border-collapse text-left text-sm"
        >
          <thead>
            <tr data-pi-ok="" className="border-b border-inverse-line">
              <th scope="col" className="px-3 py-3 sm:px-5">
                <span className="sr-only">Feature</span>
              </th>
              {columns.map((column) => (
                <th
                  key={column.id}
                  scope="col"
                  className="label-mono w-16 px-1 py-3 text-center text-[10px] text-accent-on-dark sm:w-32 sm:px-3 sm:text-xs"
                >
                  {column.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {capabilityRows.map((row) => (
              <tr
                key={row.label}
                className="border-b border-inverse-line last:border-b-0"
              >
                <th
                  scope="row"
                  data-pi-ok={row.mentionsPi ? '' : undefined}
                  className="px-3 py-3 font-normal text-core-white sm:px-5"
                >
                  {row.label}
                </th>
                {columns.map((column) => (
                  <td key={column.id} className="px-1 py-3 text-center sm:px-3">
                    {row[column.id] ? (
                      <Check
                        size={18}
                        aria-hidden="true"
                        className="mx-auto text-accent-on-dark"
                      />
                    ) : (
                      <Minus
                        size={18}
                        aria-hidden="true"
                        className="mx-auto text-grey-05"
                      />
                    )}
                    <span className="sr-only">
                      {row[column.id] ? 'Yes' : 'No'}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4">
        <CardLink href={externalLinks.capabilities}>
          {landingCopy.capabilitiesSource}
        </CardLink>
      </div>
    </div>
  );
}
