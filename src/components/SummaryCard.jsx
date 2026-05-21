function SummaryCard({ summary }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border">
      <h2 className="text-xl font-bold mb-6">
        Developer Strength Summary
      </h2>

      <div className="space-y-5">
        <div>
          <p className="text-sm text-gray-500 mb-1">
            Primary Expertise
          </p>

          <h3 className="font-semibold text-lg">
            {summary.expertise}
          </h3>
        </div>

        <div>
          <p className="text-sm text-gray-500 mb-1">
            Engineering Focus
          </p>

          <h3 className="font-semibold text-lg">
            {summary.focus}
          </h3>
        </div>

        <div>
          <p className="text-sm text-gray-500 mb-1">
            Specialty
          </p>

          <h3 className="font-semibold text-lg">
            {summary.specialty}
          </h3>
        </div>
      </div>
    </div>
  );
}

export default SummaryCard;