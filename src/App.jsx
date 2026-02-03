import { useState } from "react";
import AddSlot from "./components/AddSlot";
import SlotList from "./components/SlotList";
import ParkVehicle from "./components/ParkVehicle";
import Output from "./components/Output";

function App() {
  const [slots, setSlots] = useState([]);
  const [message, setMessage] = useState("");

  const addSlot = (slot) => {
    setSlots([...slots, slot]);
    setMessage("Slot added successfully");
  };

  const parkVehicle = (needsEV, needsCover) => {
    const available = slots
      .filter(s => !s.isOccupied)
      .filter(s => !needsEV || s.isEVCharging)
      .filter(s => !needsCover || s.isCovered)
      .sort((a, b) => a.slotNo - b.slotNo);

    if (available.length === 0) {
      setMessage("No slot available");
      return;
    }

    available[0].isOccupied = true;
    setSlots([...slots]);
    setMessage(`Vehicle parked at Slot ${available[0].slotNo}`);
  };

  const removeVehicle = (slotNo) => {
    const slot = slots.find(s => s.slotNo === slotNo);
    if (slot) {
      slot.isOccupied = false;
      setSlots([...slots]);
      setMessage(`Slot ${slotNo} is now free`);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🚗 Smart Parking Lot System</h1>

      <AddSlot addSlot={addSlot} />
      <ParkVehicle parkVehicle={parkVehicle} removeVehicle={removeVehicle} slots={slots} />
      <SlotList slots={slots} />
      <Output message={message} />
    </div>
  );
}

export default App;
