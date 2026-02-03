interface StatsCardProps {
  title: string;
  value: string | number;
}

export default function StatsCard({ title, value }: StatsCardProps) {
  return (
    <div className="bg-green-50 p-5 rounded-lg shadow text-center">
      <h4 className="text-sm font-medium text-gray-500">{title}</h4>
      <p className="mt-2 text-2xl font-bold text-green-700">{value}</p>
    </div>
  );
}
