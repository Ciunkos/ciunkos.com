import React, { useState } from 'react'

import Figure from './Figure'

const versions = ['24.22.0', '26.13.0']
const checks = [
  ['Module ABI', '137', '147', 'native-addons'],
  ['fs.R_OK', 'number', 'undefined', 'removed-apis'],
  ['fs.constants.R_OK', 'number', 'number', 'removed-apis'],
  ['localStorage', 'false', 'true', 'localstorage'],
  ['Temporal', 'undefined', 'object', 'temporal'],
  ['Map.getOrInsert', 'undefined', 'function', 'v8'],
  ['Array.fromAsync', 'function', 'function', 'helpers'],
  ['URLPattern', 'function', 'function', 'helpers']
]
const differences = checks.filter(([, before, after]) => before !== after)
const csv = [['Check', ...versions], ...checks.map(row => row.slice(0, 3))]
  .map(row => row.join(','))
  .join('\r\n')

const NodeRuntime = () => {
  const [changed, setChanged] = useState(false)
  const rows = changed ? differences : checks
  return (
    <Figure
      name="node-runtime"
      title={`${differences.length} of ${checks.length} checks changed between Node.js 24 and 26`}
      subtitle="macOS on Apple silicon, default flags"
      sources={versions.map(version => ({
        name: `Node.js ${version}`,
        href: `https://nodejs.org/en/blog/release/v${version}`
      }))}
      controls={
        <>
          <button
            type="button"
            className="VizButton"
            aria-pressed={changed}
            onClick={() => setChanged(value => !value)}
          >
            Differences only
          </button>
          <a
            download="node-24-vs-26.csv"
            href={`data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`}
          >
            Download all checks (CSV)
          </a>
        </>
      }
    >
      <table className="RuntimeMatrix">
        <thead>
          <tr>
            <th scope="col">Check</th>
            {versions.map(version => (
              <th key={version} scope="col">
                {version}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, before, after, id]) => (
            <tr key={name}>
              <th scope="row">
                <a href={`#${id}`}>{name}</a>
              </th>
              <td>{before}</td>
              <td className={before !== after ? 'RuntimeChanged' : undefined}>
                {after}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Figure>
  )
}

export default NodeRuntime
