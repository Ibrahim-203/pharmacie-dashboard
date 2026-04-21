import { useEffect, useState } from "react";

export default function ImageUpload({
  initialPreview = null,
  onChange,
  onDelete,
  uploadProgress = 0,
  loading = false
}) {
  const [preview, setPreview] = useState(initialPreview);
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    setPreview(initialPreview);
  }, [initialPreview]);

  const handleFile = (file) => {
    if (!file) return;

    const url = URL.createObjectURL(file);
    setPreview(url);

    if (onChange) onChange(file);
  };

  const handleInputChange = (e) => {
    handleFile(e.target.files[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleDelete = () => {
    setPreview(null);
    if (onChange) onChange(null);
    if (onDelete) onDelete();
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-600 mb-2">
        Image
      </label>

      <div
        onDrop={handleDrop}
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        className={`relative border-2 border-dashed rounded-2xl p-6 text-center transition cursor-pointer
        ${dragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"}
        `}
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleInputChange}
          className="hidden"
          id="fileInput"
        />

        {!preview ? (
          <label htmlFor="fileInput" className="cursor-pointer">
            <div className="flex flex-col items-center gap-2">
              <div className="text-3xl">📷</div>
              <p className="text-gray-500">
                Glisser une image ou cliquer pour uploader
              </p>
            </div>
          </label>
        ) : (
          <div className="relative">
            <img
              src={preview}
              alt="preview"
              className="mx-auto max-h-52 rounded-xl object-cover"
            />

            {/* Boutons */}
            <div className="flex justify-center gap-2 mt-3">
              <label
                htmlFor="fileInput"
                className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700"
              >
                Remplacer
              </label>

              <button
                onClick={handleDelete}
                type="button"
                className="px-3 py-1 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Supprimer
              </button>
            </div>
          </div>
        )}

        {/* Progress bar */}
        {loading && (
          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-500 mb-1">
              <span>Upload...</span>
              <span>{uploadProgress}%</span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-blue-600 h-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}