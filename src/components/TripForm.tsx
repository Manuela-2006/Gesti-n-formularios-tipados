import { useEffect, useState, type ChangeEvent, type FormEvent, type MouseEvent } from "react"
import type { TransportType, Trip } from "../types/trip"

type TripFormData = Omit<Trip, "id">

type TripFormProps = {
  editingTrip: Trip | null
  onSave: (trip: TripFormData) => void
  onCancelEdit: () => void
}

const initialFormData: TripFormData = {
  country: "",
  destination: "",
  startDate: "",
  endDate: "",
  travelers: 1,
  transport: "avion",
  budget: 0,
  confirmed: false,
  notes: "",
}

function isTransportType(value: string): value is TransportType {
  return value === "avion" || value === "tren" || value === "coche" || value === "barco"
}

export function TripForm({ editingTrip, onSave, onCancelEdit }: TripFormProps) {
  const [formData, setFormData] = useState<TripFormData>(initialFormData)

  useEffect(() => {
    if (editingTrip !== null) {
      setFormData({
        country: editingTrip.country,
        destination: editingTrip.destination,
        startDate: editingTrip.startDate,
        endDate: editingTrip.endDate,
        travelers: editingTrip.travelers,
        transport: editingTrip.transport,
        budget: editingTrip.budget,
        confirmed: editingTrip.confirmed,
        notes: editingTrip.notes,
      })
      return
    }

    setFormData(initialFormData)
  }, [editingTrip])

  const handleCountryChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const country = e.currentTarget.value
    setFormData((prev) => ({ ...prev, country }))
  }

  const handleDestinationChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const destination = e.currentTarget.value
    setFormData((prev) => ({ ...prev, destination }))
  }

  const handleStartDateChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const startDate = e.currentTarget.value
    setFormData((prev) => ({ ...prev, startDate }))
  }

  const handleEndDateChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const endDate = e.currentTarget.value
    setFormData((prev) => ({ ...prev, endDate }))
  }

  const handleTravelersChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const numericValue = Number(e.currentTarget.value)
    const travelers = Number.isFinite(numericValue) && numericValue > 0 ? numericValue : 1
    setFormData((prev) => ({ ...prev, travelers }))
  }

  const handleBudgetChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const numericValue = Number(e.currentTarget.value)
    const budget = Number.isFinite(numericValue) ? numericValue : 0
    setFormData((prev) => ({ ...prev, budget }))
  }

  const handleTransportChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    const value = e.currentTarget.value
    if (isTransportType(value)) {
      setFormData((prev) => ({ ...prev, transport: value }))
    }
  }

  const handleConfirmedChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const confirmed = e.currentTarget.checked
    setFormData((prev) => ({ ...prev, confirmed }))
  }

  const handleNotesChange = (e: ChangeEvent<HTMLTextAreaElement>): void => {
    const notes = e.currentTarget.value
    setFormData((prev) => ({ ...prev, notes }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault()
    if (formData.endDate < formData.startDate) {
      return
    }
    onSave(formData)
    if (editingTrip === null) {
      setFormData(initialFormData)
    }
  }

  const handleCancelClick = (e: MouseEvent<HTMLButtonElement>): void => {
    e.preventDefault()
    onCancelEdit()
  }

  return (
    <section className="card mb-24">
      <h2 className={editingTrip === null ? "form-title create" : "form-title edit"}>
        {editingTrip === null ? "Crear viaje" : "Editar viaje"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="compact-row two-cols">
          <div className="form-row compact">
            <label htmlFor="country">Lugar de salida</label>
            <input
              id="country"
              type="text"
              value={formData.country}
              onChange={handleCountryChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-row compact">
            <label htmlFor="destination">Destino</label>
            <input
              id="destination"
              type="text"
              value={formData.destination}
              onChange={handleDestinationChange}
              className="form-control"
              required
            />
          </div>
        </div>

        <div className="form-grid">
          <div className="form-row">
            <label htmlFor="startDate">Fecha de inicio</label>
            <input
              id="startDate"
              type="date"
              value={formData.startDate}
              onChange={handleStartDateChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-row">
            <label htmlFor="endDate">Fecha de fin</label>
            <input
              id="endDate"
              type="date"
              value={formData.endDate}
              min={formData.startDate}
              onChange={handleEndDateChange}
              className="form-control"
              required
            />
          </div>
        </div>

        <div className="compact-row">
          <div className="form-row compact">
            <label htmlFor="travelers">Viajeros</label>
            <input
              id="travelers"
              type="number"
              min={1}
              value={formData.travelers}
              onChange={handleTravelersChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-row compact">
            <label htmlFor="transport">Transporte</label>
            <select
              id="transport"
              value={formData.transport}
              onChange={handleTransportChange}
              className="form-control"
            >
              <option value="avion">Avion</option>
              <option value="tren">Tren</option>
              <option value="coche">Coche</option>
              <option value="barco">Barco</option>
            </select>
          </div>

          <div className="form-row compact">
            <label htmlFor="budget">Presupuesto</label>
            <input
              id="budget"
              type="number"
              min={0}
              step="0.01"
              value={formData.budget}
              onChange={handleBudgetChange}
              className="form-control"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <label htmlFor="notes">Notas</label>
          <textarea
            id="notes"
            value={formData.notes}
            onChange={handleNotesChange}
            className="form-control notes"
            placeholder="Ej: hotel centrico, equipaje de mano, visitas planificadas..."
          />
        </div>

        <div className="checkbox-row">
          <label htmlFor="confirmed">Confirmado</label>
          <input
            id="confirmed"
            type="checkbox"
            checked={formData.confirmed}
            onChange={handleConfirmedChange}
          />
        </div>

        <div className="actions">
          <button type="submit" className="btn">
            {editingTrip === null ? "Guardar viaje" : "Actualizar viaje"}
          </button>
          {editingTrip !== null && (
            <button type="button" onClick={handleCancelClick} className="btn btn-secondary">
              Cancelar edicion
            </button>
          )}
        </div>
      </form>
    </section>
  )
}
