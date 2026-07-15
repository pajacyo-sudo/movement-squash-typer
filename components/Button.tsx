type ButtonProps = {
  children: React.ReactNode;
};

export default function Button({ children }: ButtonProps) {
  return (
    <button className="bg-blue-600 hover:bg-blue-700 transition-all duration-200 text-white font-semibold px-6 py-3 rounded-xl">
      {children}
    </button>
  );
}
