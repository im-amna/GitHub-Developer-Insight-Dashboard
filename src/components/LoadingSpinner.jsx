function LoadingSpinner() {
  return (
    <div className="space-y-6 animate-pulse mt-10">
      <div className="bg-white rounded-2xl h-48"></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl h-96"></div>

        <div className="bg-white rounded-2xl h-96"></div>
      </div>
    </div>
  );
}

export default LoadingSpinner;