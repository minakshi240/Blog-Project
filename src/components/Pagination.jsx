import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Pagination() {
  const { page, handlePageChange, totalPages } = useContext(AppContext);

  if (!totalPages) return null;

  return (
    <div >
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-3 px-4 flex items-center gap-3">
        {page > 1 && (
          <button
            onClick={() => handlePageChange(page - 1)}
            className="text-sm px-4 py-1.5 border border-gray-300 rounded text-gray-600 hover:bg-gray-50"
          >
            Previous
          </button>
        )}
        {page < totalPages && (
          <button
            onClick={() => handlePageChange(page + 1)}
            className="text-sm px-4 py-1.5 border border-gray-300 rounded text-gray-600 hover:bg-gray-50"
          >
            Next
          </button>
        )}
        <p className="ml-auto text-sm text-gray-400">
          Page {page} of {totalPages}
        </p>
      </div>
    </div>
  );
}
