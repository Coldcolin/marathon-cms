export default function SaveBar({ saving, saved, error, onSave, saveLabel = "Save changes" }) {
  return (
    <div className="save-bar">
      <button type="button" className="btn-primary" onClick={onSave} disabled={saving}>
        {saving ? "Saving…" : saveLabel}
      </button>
      {saved && !saving && <span className="save-status success">Saved</span>}
      {error && <span className="save-status error-text">{error}</span>}
    </div>
  );
}
