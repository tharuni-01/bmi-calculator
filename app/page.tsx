import { BMICalculator } from "@/components/BMICalculator";

export default function Home() {
  return (
    <main className="min-h-screen bg-dk-surface flex items-center justify-center p-4">
      <BMICalculator />
    </main>
  );
}
