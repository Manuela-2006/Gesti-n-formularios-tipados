import type { MouseEvent } from "react"
import type { Trip } from "../types/trip"

type TripListProps = {
  trips: Trip[]
  onEdit: (trip: Trip) => void
  onDelete: (id: string) => void
}

export function TripList({ trips, onEdit, onDelete }: TripListProps) {
  const handleEditClick = (e: MouseEvent<HTMLButtonElement>, trip: Trip): void => {
    e.preventDefault()
    onEdit(trip)
  }

  const handleDeleteClick = (e: MouseEvent<HTMLButtonElement>, id: string): void => {
    e.preventDefault()
    onDelete(id)
  }

  return (
    <section className="card">
      <h2>Listado de viajes</h2>

      {trips.length === 0 ? (
        <p>No hay viajes cargados.</p>
      ) : (
        <ul>
          {trips.map((trip) => (
            <li key={trip.id} className="trip-item">
              <p>
                <strong>Destino:</strong> {trip.destination}
              </p>
              <p>
                <strong>Lugar de salida:</strong> {trip.country}
              </p>
              <p>
                <strong>Fechas:</strong> {trip.startDate} - {trip.endDate}
              </p>
              <p>
                <strong>Viajeros:</strong> {trip.travelers}
              </p>
              <p>
                <strong>Transporte:</strong> {trip.transport}
              </p>
              <p>
                <strong>Presupuesto:</strong> ${trip.budget.toFixed(2)}
              </p>
              <p>
                <strong>Estado:</strong> {trip.confirmed ? "Confirmado" : "Pendiente"}
              </p>
              {trip.notes.trim() !== "" && (
                <p>
                  <strong>Notas:</strong> {trip.notes}
                </p>
              )}
              <div className="actions">
                <button type="button" onClick={(e) => handleEditClick(e, trip)} className="btn">
                  Editar
                </button>
                <button
                  type="button"
                  onClick={(e) => handleDeleteClick(e, trip.id)}
                  className="btn btn-secondary"
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
