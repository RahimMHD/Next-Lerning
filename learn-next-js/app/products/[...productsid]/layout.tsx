export default function ProductLayout( { children }: Readonly<{ children: React.ReactNode; }> ) {
  return (
    <div className="p-4">
      <h2 className="bg-blue-500 text-white flex justify-center items-center text-2xl font-bold mb-4">Product Details</h2>
      {children}
    </div>
  );
}