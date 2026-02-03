interface DashboardCardProps {
  title: string;
  description: string;
}

export default function DashboardCard({ title, description }: DashboardCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition cursor-pointer">
      <h3 className="text-lg font-semibold text-green-700">{title}</h3>
      <p className="mt-2 text-gray-600">{description}</p>
    </div>
  );
}
