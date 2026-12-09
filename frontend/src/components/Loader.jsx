/**
 * Simple loading indicator component.
 */
const Loader = ({ text = "Loading..." }) => {
  return (
    <div className="loader-container" role="status" aria-live="polite">
      <div className="spinner" />
      <span>{text}</span>
    </div>
  );
};

export default Loader;
