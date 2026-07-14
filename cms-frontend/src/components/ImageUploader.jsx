import { useRef, useState } from "react";
import { api, assetUrl } from "../api/client";

/**
 * Small, self-contained image upload control. Uploads the chosen file to the
 * media library and reports the resulting URL back to the parent via onChange.
 */
export default function ImageUploader({ value, onChange, label = "Image" }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const media = await api.upload("/media", formData);
      onChange(media.url);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="image-uploader">
      <span className="field-label">{label}</span>
      <div className="image-uploader-row">
        {value ? (
          <img src={assetUrl(value)} alt="" className="image-preview" />
        ) : (
          <div className="image-preview image-preview-empty">No image</div>
        )}
        <div className="image-uploader-actions">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            disabled={uploading}
          />
          {value && (
            <button type="button" className="btn-link" onClick={() => onChange("")}>
              Remove
            </button>
          )}
          {uploading && <span className="hint">Uploading…</span>}
          {error && <span className="error-text">{error}</span>}
        </div>
      </div>
    </div>
  );
}
