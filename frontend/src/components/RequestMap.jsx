import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34]
});

L.Marker.prototype.options.icon = DefaultIcon;

const RequestMap = ({ requests, onAccept }) => {
    // Default center if no requests
    const center = requests.length > 0 && requests[0].location.lat
        ? [requests[0].location.lat, requests[0].location.lng]
        : [51.505, -0.09];

    return (
        <div className="h-[400px] w-full rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-sm z-0">
            <MapContainer
                center={center}
                zoom={13}
                scrollWheelZoom={true}
                className="h-full w-full"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {requests.map(req => (
                    req.location.lat && req.location.lng ? (
                        <Marker key={req._id} position={[req.location.lat, req.location.lng]}>
                            <Popup className="custom-popup">
                                <div className="p-1">
                                    <h4 className="font-bold text-slate-900">{req.title}</h4>
                                    <p className="text-xs text-slate-500 mb-2 line-clamp-2">{req.description}</p>
                                    <div className="flex justify-between items-center gap-4">
                                        <span className="text-[10px] font-bold uppercase text-primary-600 bg-primary-50 px-2 py-0.5 rounded">{req.urgency}</span>
                                        <button
                                            onClick={() => onAccept(req._id)}
                                            className="text-[10px] font-bold text-white bg-slate-900 px-3 py-1.5 rounded-lg hover:bg-primary-600 transition-colors"
                                        >
                                            Accept
                                        </button>
                                    </div>
                                </div>
                            </Popup>
                        </Marker>
                    ) : null
                ))}
            </MapContainer>
        </div>
    );
};

export default RequestMap;
