import React from "react";

export default function Section({ title, children, onAdd }) {
  return (
    <div className="mt-5">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-indigo-300 font-semibold capitalize">
          {title}
        </h3>

        {onAdd && (
          <button
            onClick={onAdd}
            className="px-2 py-1 bg-indigo-600 rounded-lg text-sm"
          >
            +
          </button>
        )}
      </div>

      <div className="space-y-3">{children}</div>
    </div>
  );
}