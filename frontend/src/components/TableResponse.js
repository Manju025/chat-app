const TableResponse = ({ data }) => {
  if (!data || data.length === 0)
    return <div className="tet-sm text-slate-500">No data</div>;
  const col = Array.from(Object.keys(data[0]));
  return (
    <div className="overflow-auto my-3 rounded-md">
      <table className="min-w-full divide-y">
        <thead className="bg-zinc-100 dark:bg-zinc-500">
          <tr>
            {col.map((c) => (
              <th
                key={c}
                className="px-4 py-2 text-left text-sm font-medium text-purple-900 dark:text-white"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y bg-white dark:bg-zinc-400">
          {data.map((row, idx) => (
            <tr key={idx}>
              {col.map((c) => (
                <td
                  key={c}
                  className="px-4 py-2 text-sm text-purple-800 dark:text-white"
                >
                  {String(row[c])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableResponse;
