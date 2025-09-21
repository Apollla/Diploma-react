import { type ChangeEvent, type FormEvent } from "react";
import { InputView } from "./InputView";
import { X } from "lucide-react";

type Props = {
  formData: {
    firstName: string;
    lastName: string;
    email: string;
    message: string;
  };
  submitted: boolean;
  onChange: (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  onSubmit: (e: FormEvent) => void;
  onClose: () => void;
};

export const JoinView = ({
  formData,
  submitted,
  onChange,
  onSubmit,
  onClose,
}: Props) => {
  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
        <div className="relative bg-white dark:bg-gray-800 dark:text-white rounded-lg shadow-lg p-6 max-w-md w-full text-center">
          <X
            className="absolute top-2 right-2 cursor-pointer hover:stroke-red-500"
            size={28}
            onClick={onClose}
          />
          <h2 className="text-xl font-bold mb-4">Thank you!</h2>
          <p className="mb-6">Your application has been submitted.</p>
          <button
            onClick={onClose}
            className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 transition"
          >
            OK
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="relative bg-white dark:bg-gray-800 dark:text-white rounded-lg shadow-lg p-6 max-w-lg w-full">
        <X
          className="absolute top-2 right-2 cursor-pointer hover:stroke-red-500"
          size={28}
          onClick={onClose}
        />

        <h2 className="text-2xl font-bold mb-2">Join as a volunteer</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspen varius
          enim in eros elementum tristique.
        </p>

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="flex gap-4">
            <InputView
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={onChange}
            />
            <InputView
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={onChange}
            />
          </div>

          <InputView
            type="email"
            name="email"
            placeholder="Email Id"
            value={formData.email}
            onChange={onChange}
          />

          <div className="flex flex-col">
            <label className="text-sm text-gray-600 dark:text-gray-300 mb-1">
              Message
            </label>
            <textarea
              name="message"
              rows={4}
              placeholder="Type your message"
              className="border rounded px-3 py-2 dark:bg-gray-700 dark:text-white"
              value={formData.message}
              onChange={onChange}
            />
          </div>

          <button
            type="submit"
            className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 transition"
          >
            Send message
          </button>
        </form>
      </div>
    </div>
  );
};