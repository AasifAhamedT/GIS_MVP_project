import MapViewer from "../components/MapViewer";
import Header from "../components/Header";

function ComplaintMap() {

  return (

    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <div className="max-w-7xl mx-auto p-8 w-full flex-grow">

        <h1 className="text-4xl font-bold mb-6">

          Urban Council GIS Dashboard

        </h1>

        <MapViewer />

      </div>

    </div>

  );

}

export default ComplaintMap;