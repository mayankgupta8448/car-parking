# Smart Parking Lot System

## Objective
To build a smart parking lot application that automatically allocates parking slots based on vehicle requirements such as EV charging and covered parking.

---

## Features
- Add parking slots with:
  - Slot number
  - Covered / Open option
  - EV Charging availability
- View all parking slots in a table
- Park a vehicle based on requirements:
  - Needs EV charging
  - Needs covered parking
- Automatically allocate the nearest available matching slot
- Remove a parked vehicle and free the slot
- Display output messages for user actions

---

## Parking Allocation Logic
1. Filter all unoccupied parking slots
2. Apply user requirements (EV / Covered)
3. Sort the eligible slots by slot number
4. Allocate the nearest slot (lowest slot number)
5. Show "No slot available" if no slot matches

---

## Tech Stack
- React
- JavaScript
- Vite
- CSS

---

## Project Structure
