export default function Card({ title, children }) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      {title && (
        <h2 className="text-lg font-semibold text-gray-700 mb-4">{title}</h2>
      )}
      {children}
    </div>
  );
}
