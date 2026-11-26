
import useForm from "./hooks/useForm";

function App() {
  const { formData, handleChange, handleSubmit } = useForm();

  return (
    <div>
      <h1>Contact Form</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <br /><br />

        <textarea
          name="message"
          placeholder="Enter your message"
          value={formData.message}
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit">Submit</button>

      </form>
    </div>
  );
}

export default App;
