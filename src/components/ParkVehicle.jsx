import { useState } from "react";

export default function ParkVehicle({ parkVehicle, removeVehicle, slots }) {
  const [needsEV, setNeedsEV] = useState(false);
  const [needsCover, setNeedsCover] = useState(false);
  const [removeSlot, setRemoveSlot] = useState("");

  return (
    <div>
      <h3>Park Vehicle</h3>
      <label>
        <input type="checkbox" onChange={e => setNeedsEV(e.target.checked)} />
        Needs EV
      </label>
      <label>
        <input type="checkbox" onChange={e => setNeedsCover(e.target.checked)} />
        Needs Cover
      </label>
      <button onClick={() => parkVehicle(needsEV, needsCover)}>Park</button>

      <h3>Remove Vehicle</h3>
      <select onChange={e => setRemoveSlot(Number(e.target.value))}>
        <option>Select Slot</option>
        {slots.map(s => (
          <option key={s.slotNo} value={s.slotNo}>{s.slotNo}</option>
        ))}
      </select>
      <button onClick={() => removeVehicle(removeSlot)}>Remove</button>
    </div>
  );
}
