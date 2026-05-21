function ErrorMessage({ message }) {
  return (
    <div className="mt-5 bg-red-100 border border-red-200 text-red-600 p-4 rounded-2xl">
      {message}
    </div>
  );
}

export default ErrorMessage;