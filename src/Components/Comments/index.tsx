import Message from "../Message";
import "./styles.css";

export default function Comments() {
  return (
    <>
      <div className="dsct-container">
        <div className="dsct-comments-container">
          <h3>O que estão dizendo</h3>
          <Message />
          <Message />
          <Message />
          <Message />
          <Message />
        </div>
      </div>
    </>
  );
}
