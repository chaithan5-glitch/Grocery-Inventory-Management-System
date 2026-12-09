/**
 * Reusable alert banner for displaying error or success messages.
 */
const Message = ({ type = "error", text }) => {
  if (!text) return null;

  return (
    <div className={`message message-${type}`} role="alert">
      {text}
    </div>
  );
};

export default Message;
