import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function InputField({
  icon: Icon,
  type = "text",
  name,
  placeholder,
  value,
  onChange,
}) {
  const [show, setShow] = useState(false); // CHANGED
  const isPassword = type === "password"; // CHANGED

  return (
    <div className="input-field">
      {Icon && <Icon size={18} className="input-icon" />}
      <input
        type={isPassword && show ? "text" : type} // CHANGED
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
      />
      {/* CHANGED: eye button, only for password fields */}
      {isPassword && (
        <button
          type="button"
          className="eye-btn"
          onClick={() => setShow(!show)}
          aria-label="Toggle password visibility"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      )}
    </div>
  );
}