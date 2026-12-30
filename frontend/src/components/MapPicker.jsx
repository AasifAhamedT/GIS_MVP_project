import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
} from "react-leaflet";

function LocationMarker({ complaint, setComplaint }){

  useMapEvents({

    click(event) {

      setComplaint({
  ...complaint,
  latitude: event.latlng.lat,
  longitude: event.latlng.lng,
});

    },

  });

  if (!complaint.latitude || !complaint.longitude) return null;

  return (

    <Marker

      position={[

        parseFloat(complaint.latitude),

        parseFloat(complaint.longitude),

      ]}

    />

  );

}

function MapPicker({ complaint, setComplaint }) {

  return (

    <MapContainer

      center={[6.9271, 79.8612]}

      zoom={13}

      style={{

        height: "500px",

        width: "100%",

        borderRadius: "12px",

      }}

    >

      <TileLayer

        attribution='&copy; OpenStreetMap contributors'

        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

      />

      <LocationMarker

        complaint={complaint}

        setComplaint={setComplaint}

      />

    </MapContainer>

  );

}

export default MapPicker;