import { useState } from "react"
import { TripForm } from "./components/TripForm"
import { TripList } from "./components/TripList"
import type { Trip } from "./types/trip"
import "./App.css"

function createTripId(): string {
  if (typeof globalThis.crypto !== "undefined" && typeof globalThis.crypto.randomUUID === "function") {
    return globalThis.crypto.randomUUID()
  }
  return `${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`
}

function App() {
  const [trips, setTrips] = useState<Trip[]>([])
  const [editingTrip, setEditingTrip] = useState<Trip | null>(null)

  const handleSaveTrip = (tripData: Omit<Trip, "id">): void => {
    if (editingTrip !== null) {
      setTrips((prevTrips) =>
        prevTrips.map((trip) => (trip.id === editingTrip.id ? { ...trip, ...tripData } : trip))
      )
      setEditingTrip(null)
      return
    }

    const newTrip: Trip = {
      id: createTripId(),
      ...tripData,
    }

    setTrips((prevTrips) => [...prevTrips, newTrip])
  }

  const handleEditTrip = (trip: Trip): void => {
    setEditingTrip(trip)
  }

  const handleDeleteTrip = (id: string): void => {
    setTrips((prevTrips) => prevTrips.filter((trip) => trip.id !== id))
    if (editingTrip !== null && editingTrip.id === id) {
      setEditingTrip(null)
    }
  }

  const handleCancelEdit = (): void => {
    setEditingTrip(null)
  }

  return (
    <main className="app">
      <h1>Gestion de viajes</h1>

      <TripForm editingTrip={editingTrip} onSave={handleSaveTrip} onCancelEdit={handleCancelEdit} />

      <TripList trips={trips} onEdit={handleEditTrip} onDelete={handleDeleteTrip} />
    </main>
  )
}

export default App
