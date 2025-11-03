import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Navbar2 from "../componenets/Navbar2";

const SellerDashboard = () => {
  const fetchData = async () => {
    const [metricsRes, ordersRes, productsRes] = await Promise.all([
      axios.get("http://localhost:3007/api/seller/dashboard/metrics", {
        withCredentials: true,
      }),
      axios.get("http://localhost:3007/api/seller/dashboard/orders", {
        withCredentials: true,
      }),
      axios.get("http://localhost:3007/api/seller/dashboard/products", {
        withCredentials: true,
      }),
    ]);

    return {
      metrics: metricsRes.data,
      orders: ordersRes.data.orders,
      products: productsRes.data.products,
    };
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["sellerDashboard"],
    queryFn: fetchData,
  });

  if (isLoading) return <div>Loading dashboard...</div>;
  if (error) return <div>Failed to load dashboard</div>;

  const { metrics, orders, products }:any = data;

  return (
  <>
        <Navbar2 />
    <div className="min-h-screen bg-gray-50">
  

      <div className="p-6 max-w-6xl mx-auto">

        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          <MetricCard title="Total Sales" value={metrics.totalSales} />
          <MetricCard title="Total Revenue" value={`₹ ${metrics.totalRevenue}`} />
          <MetricCard title="Total Products" value={products.length} />
        </div>

        {/* Top Products Section */}
        <div className="bg-white shadow rounded-xl p-4 mb-6">
          <h2 className="font-semibold mb-2">Top Selling Products</h2>
          <ul>
            {metrics.topProducts?.map((prod: any) => (
              <li key={prod.product._id} className="flex justify-between py-2 border-b">
                <span>{prod.product.name}</span>
                <span>Qty: {prod.quantity}</span>
                <span>₹ {prod.revenue}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Orders */}
        <div className="bg-white shadow rounded-xl p-4">
          <h2 className="font-semibold mb-3">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-gray-100">
                  <th className="p-2 text-left">Buyer</th>
                  <th className="p-2 text-left">Product</th>
                  <th className="p-2 text-left">Qty</th>
                  <th className="p-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders?.map((order: any) =>
                  order.item.map((it: any, idx: number) => (
                    <tr className="border-b" key={idx}>
                      <td className="p-2">{order.buyer?.name}</td>
                      <td className="p-2">{it.product?.name}</td>
                      <td className="p-2">{it.quantity}</td>
                      <td className="p-2 font-medium">{order.status}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  </>
  );
};

export default SellerDashboard;

const MetricCard = ({ title, value }: { title: string; value: any }) => (
  <div className="bg-white p-4 rounded-xl shadow text-center">
    <h3 className="text-sm text-gray-600">{title}</h3>
    <p className="text-xl font-semibold mt-2">{value}</p>
  </div>
);
