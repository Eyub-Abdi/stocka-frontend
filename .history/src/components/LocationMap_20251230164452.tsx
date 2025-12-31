import { useEffect, useState, useRef } from 'react'
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix default marker icon issue with Leaflet in React
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png'
})

interface SearchResult {
  place_id: number
  lat: string
  lon: string
  display_name: string
}

interface LocationMapProps {
  latitude: number | null
  longitude: number | null
  onLocationChange: (lat: number, lng: number) => void
  isEditing: boolean
}

function MapController({ center }: { center: [number, number] }) {
  const map = useMap()
  
  useEffect(() => {
    map.setView(center, 15)
  }, [center, map])
  
  return null
}

function LocationMarker({ onLocationChange, isEditing, onPlaceSelect }: { onLocationChange: (lat: number, lng: number) => void; isEditing: boolean; onPlaceSelect: (place: string) => void }) {
  const [position, setPosition] = useState<L.LatLng | null>(null)

  const map = useMapEvents({
    async click(e) {
      if (isEditing) {
        setPosition(e.latlng)
        onLocationChange(e.latlng.lat, e.latlng.lng)

        // Reverse geocoding to get place name
        try {
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${e.latlng.lat}&lon=${e.latlng.lng}&zoom=18&addressdetails=1`)
          const data = await response.json()
          const placeName = data.display_name || 'Unknown location'
          onPlaceSelect(placeName)
        } catch (error) {
          console.error('Error fetching place name:', error)
          onPlaceSelect('Location selected')
        }
      }
    }
  })

  return position === null ? null : <Marker position={position} />
}

const LocationMap = ({ latitude, longitude, onLocationChange, isEditing }: LocationMapProps) => {
  // Default to Dar es Salaam, Tanzania
  const defaultCenter: [number, number] = [-6.7924, 39.2083]
  const [center, setCenter] = useState<[number, number]>(latitude && longitude ? [latitude, longitude] : defaultCenter)
  const [mapKey, setMapKey] = useState(0)
  const [placeName, setPlaceName] = useState<string>('')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Tanzania bounds (southwest, northeast corners)
  const tanzaniaBounds: [[number, number], [number, number]] = [
    [-11.745, 29.327], // Southwest
    [-0.985, 40.444] // Northeast
  ]

  useEffect(() => {
    // Force map re-render when editing state changes
    setMapKey(prev => prev + 1)
  }, [isEditing])

  // Search for places
  const handleSearch = async (query: string) => {
    setSearchQuery(query)
    
    if (query.length < 3) {
      setSearchResults([])
      setShowResults(false)
      return
    }

    // Debounce search
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current)
    }

    searchTimeoutRef.current = setTimeout(async () => {
      setIsSearching(true)
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&countrycodes=tz&limit=5&addressdetails=1`
        )
        const data = await response.json()
        setSearchResults(data)
        setShowResults(true)
      } catch (error) {
        console.error('Error searching places:', error)
        setSearchResults([])
      } finally {
        setIsSearching(false)
      }
    }, 500)
  }

  // Select a search result
  const handleSelectPlace = (result: SearchResult) => {
    const lat = parseFloat(result.lat)
    const lng = parseFloat(result.lon)
    
    setCenter([lat, lng])
    onLocationChange(lat, lng)
    setPlaceName(result.display_name)
    setSearchQuery('')
    setShowResults(false)
    setSearchResults([])
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center gap-2">
        <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        Business Location
      </h3>

      {isEditing && (
        <>
          <div className="mb-3 relative">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search for a location in Tanzania..."
                className="input w-full pl-10"
              />
              <svg className="w-5 h-5 text-secondary-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {isSearching && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <div className="w-4 h-4 border-2 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}
            </div>
            
            {showResults && searchResults.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-secondary-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                {searchResults.map((result) => (
                  <button
                    key={result.place_id}
                    onClick={() => handleSelectPlace(result)}
                    className="w-full text-left px-4 py-3 hover:bg-secondary-50 transition-colors border-b border-secondary-100 last:border-b-0 focus:outline-none"
                  >
                    <div className="flex items-start gap-2">
                      <svg className="w-4 h-4 text-primary-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <p className="text-sm text-secondary-900">{result.display_name}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <div className="mb-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Search for a location or click on the map to set your business location
            </p>
          </div>
        </>
      )}

      <div className="rounded-lg overflow-hidden border border-secondary-200" style={{ height: '400px' }}>
        <MapContainer key={mapKey} center={center} zoom={13} minZoom={6} maxZoom={18} style={{ height: '100%', width: '100%' }} scrollWheelZoom={isEditing} maxBounds={tanzaniaBounds} maxBoundsViscosity={1.0}>
          <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" lang="en" />
          <MapController center={center} />
          <LocationMarker onLocationChange={onLocationChange} isEditing={isEditing} onPlaceSelect={setPlaceName} />
          {latitude && longitude && <Marker position={[latitude, longitude]} />}
        </MapContainer>
      </div>

      {placeName && (
        <div className="mt-3 p-3 bg-primary-50 border border-primary-200 rounded-lg">
          <div className="flex items-start gap-2">
            <svg className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <div>
              <p className="text-xs text-primary-600 font-medium mb-1">Selected Location</p>
              <p className="text-sm text-primary-900 font-semibold">{placeName}</p>
            </div>
          </div>
        </div>
      )}

      {latitude && longitude && (
        <div className="mt-3 p-3 bg-secondary-50 rounded-lg">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-secondary-500 font-medium">Latitude:</span>
              <p className="font-semibold text-secondary-900">{latitude.toFixed(6)}</p>
            </div>
            <div>
              <span className="text-secondary-500 font-medium">Longitude:</span>
              <p className="font-semibold text-secondary-900">{longitude.toFixed(6)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default LocationMap
