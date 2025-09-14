function ErrorMessage({ message }) {
  return (
    <div className="bg-red-500 text-white px-4 py-2 rounded-md shadow-md mt-4">
      ⚠️ {message}
    </div>
  );
}

export default ErrorMessage;
