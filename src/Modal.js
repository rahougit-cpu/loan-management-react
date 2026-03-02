export default function Modal({ isVisible, errorMessage = null }) {
  if (!isVisible) return null; // إذا لم يكن مرئياً لا ترجع شيئاً

  return (
    <div id="modal">
      <div id="modal-content">
        <h1 style={{ color: errorMessage ? "red" : "green" }}>
          {errorMessage ?? "The Form Has Been Submitted Successfully"}
        </h1>
      </div>
    </div>
  );
}
