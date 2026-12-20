import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { contactSchema, type ContactFormValues } from "@/utils/contactSchema";
import { submitContactForm } from "@/services/contact";

export default function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitting(true);
    try {
      const result = await submitContactForm(values);
      if (result.status === "sent") {
        toast.success("Message sent — I'll get back to you soon.");
      } else {
        toast.info("Opening your email client to send this message.");
      }
      reset();
    } catch (err) {
      console.error(err);
      toast.error(
        "Something went wrong sending that. Try emailing me directly instead.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const err = (name: keyof ContactFormValues) => errors[name]?.message;
  const invalid = (name: keyof ContactFormValues) =>
    errors[name] ? true : undefined;

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="two">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Jane Doe"
            aria-invalid={invalid("name")}
            aria-describedby={err("name") ? "name-error" : undefined}
            {...register("name")}
          />
          {err("name") && (
            <p className="err" id="name-error">
              {err("name")}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="jane@company.com"
            aria-invalid={invalid("email")}
            aria-describedby={err("email") ? "email-error" : undefined}
            {...register("email")}
          />
          {err("email") && (
            <p className="err" id="email-error">
              {err("email")}
            </p>
          )}
        </div>
      </div>

      <div className="field">
        <label htmlFor="subject">Subject</label>
        <input
          id="subject"
          type="text"
          placeholder="Let's work together"
          aria-invalid={invalid("subject")}
          aria-describedby={err("subject") ? "subject-error" : undefined}
          {...register("subject")}
        />
        {err("subject") && (
          <p className="err" id="subject-error">
            {err("subject")}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell me a bit about your project or idea."
          aria-invalid={invalid("message")}
          aria-describedby={err("message") ? "message-error" : undefined}
          {...register("message")}
        />
        {err("message") && (
          <p className="err" id="message-error">
            {err("message")}
          </p>
        )}
      </div>

      <button className="btn btn-primary" type="submit" disabled={submitting}>
        {submitting ? (
          <>
            <Loader2 className="animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            Send message <Send aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
