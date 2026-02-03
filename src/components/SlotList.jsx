export default function SlotList({ slots }) {
  return (
    <div>
      <h3>All Slots</h3>
      <table border="1">
        <thead>
          <tr>
            <th>Slot</th>
            <th>Covered</th>
            <th>EV</th>
            <th>Occupied</th>
          </tr>
        </thead>
        <tbody>
          {slots.map(s => (
            <tr key={s.slotNo}>
              <td>{s.slotNo}</td>
              <td>{s.isCovered ? "Yes" : "No"}</td>
              <td>{s.isEVCharging ? "Yes" : "No"}</td>
              <td>{s.isOccupied ? "Yes" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
