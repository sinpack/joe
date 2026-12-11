'use client'

import { useRef, type ReactNode } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L, { type LatLngExpression } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import MarkerIcon from 'leaflet/dist/images/marker-icon.png'
import MarkerShadow from 'leaflet/dist/images/marker-shadow.png'

import { PrimarySolidButton } from './Buttons'

const officeCoordinates: LatLngExpression = [38.26002812552977, 21.745253928081667]

const officeMarkerIcon = new L.Icon({
  iconUrl: MarkerIcon.src,
  iconRetinaUrl: MarkerIcon.src,
  iconSize: [25, 41],
  iconAnchor: [12.5, 41],
  popupAnchor: [0, -41],
  shadowUrl: MarkerShadow.src,
  shadowSize: [41, 41]
})

type MapProps = {
  officeIcon?: ReactNode
  children?: ReactNode
}

export default function Map({ officeIcon, children }: MapProps) {
  const mapRef = useRef<L.Map | null>(null)

  function centerOnOffice() {
    mapRef.current?.setView(officeCoordinates, 20)
  }

  return (
    <div className="flex w-full flex-col items-center gap-6 bg-sky-50">
      <div className="flex w-full flex-col items-center gap-3 text-center">
        {officeIcon && (
          <span aria-hidden="true" className="inline-flex items-center text-slate-700">
            {officeIcon}
          </span>
        )}

        <PrimarySolidButton
          text="ΔΙΕΥΘΥΝΣΗ ΓΡΑΦΕΙΟΥ"
          onClick={centerOnOffice}
          width={200}
        />

        {children && (
          <div className="flex flex-col items-center gap-1">
            {children}
          </div>
        )}
      </div>

      <div className="h-[280px] w-full max-w-[280px] sm:h-[60vh] sm:max-h-[500px] sm:max-w-[min(80vw,800px)] lg:h-[50vh] lg:max-h-[600px] lg:max-w-[min(70vw,900px)]">
        <MapContainer
          ref={mapRef}
          center={officeCoordinates}
          zoom={18}
          scrollWheelZoom={false}
          className="h-full w-full rounded-xl shadow-xl"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker position={officeCoordinates} icon={officeMarkerIcon}>
            <Popup>ΓΡΑΦΕΙΟ</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  )
}