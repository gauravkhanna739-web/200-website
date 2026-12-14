import { useEffect, useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
  useMap,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { BUSINESS_CONFIG, buildDirectionsUrl } from '../config/business';
import type { ServiceAreaLocation } from '../data/locations';

interface ServiceAreasMapProps {
  locations: ServiceAreaLocation[];
  selectedLocation: ServiceAreaLocation;
  onSelectLocation: (loc: ServiceAreaLocation) => void;
  heightClass?: string;
}

function MapCameraSync({ selectedLocation }: { selectedLocation: ServiceAreaLocation }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    map.panTo({ lat: selectedLocation.lat, lng: selectedLocation.lng });
    map.setZoom(selectedLocation.isHeadquarters ? 13 : 12);
  }, [map, selectedLocation]);

  return null;
}

function AreaMarker({
  location,
  isSelected,
  onSelect,
}: {
  location: ServiceAreaLocation;
  isSelected: boolean;
  onSelect: (loc: ServiceAreaLocation) => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: location.lat, lng: location.lng }}
        onClick={() => onSelect(location)}
        title={location.name}
      >
        <Pin
          background={location.isHeadquarters ? '#141413' : isSelected ? '#B89347' : '#3F3A32'}
          borderColor={location.isHeadquarters ? '#D4AF63' : '#FAF8F4'}
          glyphColor={location.isHeadquarters ? '#D4AF63' : '#FAF8F4'}
          scale={location.isHeadquarters ? 1.25 : isSelected ? 1.15 : 0.95}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={() => {}}>
          <div className="p-1 text-[#141413] font-sans">
            <p className="font-semibold text-sm leading-snug">{location.name}</p>
            <p className="text-xs text-[#57534E] mt-1">{location.zone}</p>
            <p className="text-xs text-[#57534E] mt-1 tabular-nums">
              PIN: {location.pinCodes.join(', ')}
            </p>
            <a
              href={buildDirectionsUrl(location.lat, location.lng)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-[#8E6D28] hover:underline"
            >
              <span>Get Directions</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function ServiceAreasMap({
  locations,
  selectedLocation,
  onSelectLocation,
  heightClass = 'h-[420px] lg:h-[500px]',
}: ServiceAreasMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [quotaReached, setQuotaReached] = useState(false);

  useEffect(() => {
    const onQuota = () => setQuotaReached(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  if (!apiKey || apiKey === 'MY_GOOGLE_MAPS_API_KEY' || quotaReached) {
    return (
      <div
        className={`${heightClass} w-full rounded-xl border border-[#E7E2D8] bg-[#141413] text-[#F5F2EC] p-8 flex flex-col justify-between`}
      >
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#D4AF63]">
            <MapPin className="w-4 h-4" />
            <span>Headquarters & Coverage Location</span>
          </div>
          <h3 className="font-display text-2xl font-semibold">
            {selectedLocation.name}
          </h3>
          <p className="text-sm text-[#A8A29E] max-w-md">
            {BUSINESS_CONFIG.address.full}
          </p>
          <p className="text-xs font-mono text-[#D4AF63] tabular-nums">
            Coordinates: {selectedLocation.lat.toFixed(4)}° N, {selectedLocation.lng.toFixed(4)}° E
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#262420]">
          <a
            href={buildDirectionsUrl(selectedLocation.lat, selectedLocation.lng)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#B89347] text-[#111111] text-xs font-semibold rounded-md hover:bg-[#C9A456] transition-colors"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Open in Google Maps</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={`${heightClass} w-full rounded-xl overflow-hidden border border-[#E7E2D8] bg-[#EFECE6]`}>
      <APIProvider apiKey={apiKey} language="en" region="IN" libraries={['marker']}>
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={{
            lat: BUSINESS_CONFIG.coordinates.lat,
            lng: BUSINESS_CONFIG.coordinates.lng,
          }}
          defaultZoom={12}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <MapCameraSync selectedLocation={selectedLocation} />
          {locations.map((loc) => (
            <AreaMarker
              key={loc.id}
              location={loc}
              isSelected={selectedLocation.id === loc.id}
              onSelect={onSelectLocation}
            />
          ))}
        </GoogleMap>
      </APIProvider>
    </div>
  );
}
