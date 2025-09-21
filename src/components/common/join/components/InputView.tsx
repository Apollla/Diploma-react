import { type ChangeEvent } from "react";

type Props = {
  value: string | number;
  type: "text" | "email" | "password" | "phone";
  name: string;
  placeholder: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

export const InputView = ({ onChange, ...props }: Props) => {
  return (
    <input
      className="border rounded border-gray-300 px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
      onChange={onChange}
      {...props}
    />
  );
};
