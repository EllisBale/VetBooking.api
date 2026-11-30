
import { useNavigate } from "react-router-dom";


const OwnerDetails = () => {

    const navigate = useNavigate();

    return (
        <div>
            {/* Navigation */}
            <div className="flex justify-between items-center border-b pb-4 dark:border-slate-800">
                    <button
                        onClick={() => navigate(-1)}
                        className="px-4 py-2 bg-slate-200 text-white dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 rounded-lg font-semibold transition"
                    >
                        ← Back to Owners
                    </button>
                    <h1 className="text-2xl font-bold"></h1>
                </div>
        </div>
    )
}
export default OwnerDetails;