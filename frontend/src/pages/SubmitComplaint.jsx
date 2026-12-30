import { useState } from "react";
import ComplaintForm from "../components/ComplaintForm";
import MapPicker from "../components/MapPicker";
import { createComplaint } from "../services/complaintApi";
import Header from "../components/Header";

function SubmitComplaint() {

    const [complaint, setComplaint] = useState({

        title: "",

        description: "",

        category: "Garbage",

        latitude: null,

        longitude: null

    });

    const handleSubmit = async () => {

    try {

        // Basic validation
        if (
            !complaint.title ||
            !complaint.description ||
            !complaint.latitude ||
            !complaint.longitude
        ) {

            alert("Please complete the form and select a location.");

            return;
        }

        const response = await createComplaint(complaint);

        alert(response.message);

        // Reset the form
        setComplaint({
            title: "",
            description: "",
            category: "Garbage",
            latitude: null,
            longitude: null
        });

    } catch (error) {

        console.error(error);

        alert("Failed to submit complaint.");

    }

};

    return (

        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <div className="max-w-7xl mx-auto p-8 w-full flex-grow">

                <h1 className="text-4xl font-bold mb-8">

                    Smart Urban Council GIS MVP

                </h1>

                <div className="grid grid-cols-2 gap-8">

                    <ComplaintForm
    complaint={complaint}
    setComplaint={setComplaint}
    handleSubmit={handleSubmit}
/>

                    <MapPicker

                        complaint={complaint}

                        setComplaint={setComplaint}

                    />

                </div>

                <div className="mt-8 bg-white rounded-xl shadow p-6">

                    <h2 className="text-2xl font-bold mb-4">

                        Complaint Object

                    </h2>

                    <pre>

                        {JSON.stringify(complaint, null, 2)}

                    </pre>

                </div>

            </div>

        </div>

    );

}

export default SubmitComplaint;