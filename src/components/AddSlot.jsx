import { useState } from "react";

export default function AddSlot({ addSlot }) {
  const [slotNo, setSlotNo] = useState("");
  const [isCovered, setIsCovered] = useState(false);
  const [isEVCharging, setIsEVCharging] = useState(false);

  const handleSubmit = () => {
    addSlot({
      slotNo: Number(slotNo),
      isCovered,
      isEVCharging,
      isOccupied: false
    });
    setSlotNo("");
  };

  return (
    <div>
      <h3>Add Parking Slot</h3>
      <input placeholder="Slot No" value={slotNo} onChange={e => setSlotNo(e.target.value)} />
      <label>
        <input type="checkbox" onChange={e => setIsCovered(e.target.checked)} />
        Covered
      </label>
      <label>
        <input type="checkbox" onChange={e => setIsEVCharging(e.target.checked)} />
        EV Charging
      </label>
      <button onClick={handleSubmit}>Add Slot</button>
    </div>
  );
}
