import { useState } from "react";

const Contact = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: ""
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => { setSubmitted(false) }, 5000);
    };

    return (
        <div className="contact-wrapper">
            <div className="contact-container">
                <div className="contact-header">
                    <h1 className="contact-title">Let's Connect</h1>
                    <p className="contact-subtitle">
                        Have a question or want to work together? Drop me a message.
                    </p>
                </div>

                {submitted && (
                    <div className="success-message">
                        <svg className="success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p>Message sent successfully! I'll get back to you soon.</p>
                    </div>
                )}

                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name" className="form-label">Your Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            className="form-input"
                            placeholder="Jane Doe"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email" className="form-label">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            className="form-input"
                            placeholder="jane@example.com"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="message" className="form-label">Your Message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows={6}
                            value={form.message}
                            onChange={handleChange}
                            required
                            className="form-input form-textarea"
                            placeholder="Tell me about your project..."
                        />
                    </div>

                    <button type="submit" className="submit-button">
                        <span className="button-text">Send Message</span>
                        <svg className="button-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </button>
                </form>

                <div className="contact-footer">
                    <p>Or email me directly at <a href="mailto:hello@yourname.com">hello@yourname.com</a></p>
                </div>
            </div>

            <div className="background-decoration">
                <div className="decoration-circle decoration-circle-1"></div>
                <div className="decoration-circle decoration-circle-2"></div>
                <div className="decoration-circle decoration-circle-3"></div>
            </div>
        </div>
    );
};

export default Contact;