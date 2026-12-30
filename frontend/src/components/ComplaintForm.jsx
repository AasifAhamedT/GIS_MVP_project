function ComplaintForm({

   complaint,

setComplaint,

handleSubmit

}) {

    const handleChange = (event) => {

        const { name, value } = event.target;

        setComplaint({

            ...complaint,

            [name]: value

        });

    };

    return (

        <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-2xl font-bold mb-6">

                Complaint Details

            </h2>

            <div className="space-y-5">

                <div>

                    <label className="block font-semibold mb-2">

                        Complaint Title

                    </label>

                    <input

                        type="text"

                        name="title"

                        value={complaint.title}

                        onChange={handleChange}

                        className="w-full border rounded-lg p-3"

                    />

                </div>

                <div>

                    <label className="block font-semibold mb-2">

                        Description

                    </label>

                    <textarea

                        rows="5"

                        name="description"

                        value={complaint.description}

                        onChange={handleChange}

                        className="w-full border rounded-lg p-3"

                    />

                </div>

                <div>

                    <label className="block font-semibold mb-2">

                        Category

                    </label>

                    <select

                        name="category"

                        value={complaint.category}

                        onChange={handleChange}

                        className="w-full border rounded-lg p-3"

                    >

                        <option>Garbage</option>

                        <option>Road Damage</option>

                        <option>Street Light</option>

                        <option>Water Leakage</option>

                        <option>Drainage</option>

                    </select>

</div>

<div>

    <button
        type="button"
        onClick={handleSubmit}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg p-3 transition"
    >
        Submit Complaint
    </button>



                </div>

            </div>

        </div>

    );

}

export default ComplaintForm;