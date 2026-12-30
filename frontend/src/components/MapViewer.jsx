import { useEffect, useState } from "react";

import {
    MapContainer,
    TileLayer,
    Marker,
    Popup
} from "react-leaflet";

import { getAllComplaints } from "../services/complaintApi";

function MapViewer() {

    const [complaints, setComplaints] = useState([]);

    useEffect(() => {

        loadComplaints();

    }, []);

    const loadComplaints = async () => {

        try {

            const data = await getAllComplaints();

            setComplaints(data);

        }

        catch (error) {

            console.error(error);

        }

    };

    return (

        <MapContainer

            center={[6.9271,79.8612]}

            zoom={13}

            style={{

                height:"600px",

                width:"100%",

                borderRadius:"12px"

            }}

        >

            <TileLayer

                attribution="&copy; OpenStreetMap contributors"

                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

            />

            {

                complaints
                    .filter(complaint => complaint.latitude && complaint.longitude)
                    .map((complaint)=>(

                        <Marker

                            key={complaint.complaint_id}

                            position={[

                                parseFloat(complaint.latitude),

                                parseFloat(complaint.longitude)

                            ]}

                        >
                            <Popup>
                                <div className="p-1">
                                    <h3 className="font-bold text-base mb-1">{complaint.title}</h3>
                                    <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full font-semibold mb-2">
                                        {complaint.category}
                                    </span>
                                    <p className="text-gray-600 text-sm">{complaint.description}</p>
                                </div>
                            </Popup>
                        </Marker>

                    ))

            }

        </MapContainer>

    );

}

export default MapViewer;