export type TransportType = "avion" | "tren" | "coche" | "barco"

export type Trip = {
  id: string
  country: string
  destination: string
  startDate: string
  endDate: string
  travelers: number
  transport: TransportType
  budget: number
  confirmed: boolean
  notes: string
}
