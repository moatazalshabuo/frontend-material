
import { FaTimes } from "react-icons/fa";
import { useErquest } from "../../context/ERequestsContext";

export const AddRequestModal: React.FC= () => {


  const {handelopen ,addRequestmodel,handeladdRequest}= useErquest()
 

  if (!addRequestmodel) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-99999" style={{backgroundColor:'rgba(0,0,0,0.5)'}}>
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-slate-900">
            Add New Request
          </h3>
          <button
            onClick={()=>handelopen(false)}
            className="text-slate-400 hover:text-slate-600"
          >
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handeladdRequest} className="space-y-4">
          {/* <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Select Store
            </label>
            <select
              value={storeId}
              onChange={(e) => setStoreId(parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            >
              {stores.map((store) => (
                <option key={store.id} value={store.id}>
                  {store.name}
                </option>
              ))}
            </select>
          </div> */}

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={()=>handelopen(false)}
              className="flex-1 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-200 rounded-lg hover:bg-slate-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
            >
              Create Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
