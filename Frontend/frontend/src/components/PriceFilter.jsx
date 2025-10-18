export default function PriceFilter({ max, onChange }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <label className="font-medium">Price:</label>
      <input
        type="range"
        min="0"
        max="1000"
        value={max}
        onChange={(e) => onChange(e.target.value)}
        className="w-48"
      />
      <span className="text-blue-600 font-semibold">{max}</span>
    </div>
  );
}
