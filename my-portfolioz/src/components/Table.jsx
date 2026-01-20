import './Table.css'

function Table() {
  const data = [
    
    {
      id: 1,
      title: 'Portfolio Website',
      category: 'Web Development',
      status: 'Completed',
      year: 2025,
    },
    {
      id: 2,
      title: 'Ai and Machine Learning',
      category: 'Skills',
      status: 'planned',
      year: 2026,
    },
    {
      id: 3,
      title: 'SQL',
      category: 'Data Analytics',
      status: 'Planned',
      year: 2026,
    },
  ]

  return (
    <section className="table-section">
      <h2 className="table-title">Projects Overview</h2>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>S/N</th>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Year</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.title}</td>
                <td>{item.category}</td>
                <td>
                  <span className={`status ${item.status.toLowerCase().replace(' ', '-')}`}>
                    {item.status}
                  </span>
                </td>
                <td>{item.year}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default Table
