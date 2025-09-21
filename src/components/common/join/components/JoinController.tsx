import { useState, type ChangeEvent, type FormEvent } from "react";
import { JoinView } from "./JoinView";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export const JoinController = ({ isOpen, onClose }: Props) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleOnChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const key = e.currentTarget.name as keyof typeof formData;
    setFormData({ ...formData, [key]: e.currentTarget.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (
      formData.firstName &&
      formData.lastName &&
      formData.email &&
      formData.message
    ) {
      console.log("submitted:", formData);
      setSubmitted(true);
    }
  };

  if (!isOpen) return null;

  return (
    <JoinView
      formData={formData}
      submitted={submitted}
      onChange={handleOnChange}
      onSubmit={handleSubmit}
      onClose={onClose}
    />
  );
};
