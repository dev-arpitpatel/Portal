import DashboardMetrics from "../../components/DashboardMetrics";
import DashboardMonthlySalesChart from "../../components/DashboardMonthlySalesChart";
import DashboardStatisticsChart from "../../components/DashboardStatisticsChart";
import DashboardMonthlyTarget from "../../components/DashboardMonthlyTarget";
import DashboardRecentOrders from "../../components/DashboardRecentOrders";
import DashboardDemographicCard from "../../components/DashboardDemographicCard";
import DashboardWelcomeCard from "../../components/DashboardWelcomeCard";
import PageMeta from "../../components/common/PageMeta";
import { UserContext } from "../../context/UserContext";

export default function Home() {
  return (
    <UserContext.Provider value={{ firstName: "Arpit", lastName: "Patel", email: "AquariusInfluence@gmail.com" }}>
      <>
        <PageMeta
          title="Aquarius Influence Portal Home | Admin & Client"
          description="Role-based dashboard with tailored navigation for clients and admins to manage products, invoices, documents, and more."
        />
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {/* Welcome Card at the top, full width */}
          {/* <div className="col-span-12 mb-4">
            <DashboardWelcomeCard />
          </div> */}
          <div className="col-span-12 space-y-6 xl:col-span-7">
          <DashboardWelcomeCard />
            <DashboardMetrics />

            <DashboardMonthlySalesChart />
          </div>

          <div className="col-span-12 xl:col-span-5">
            <DashboardMonthlyTarget />
          </div>

          <div className="col-span-12">
            <DashboardStatisticsChart />
          </div>

          <div className="col-span-12 xl:col-span-5">
            <DashboardDemographicCard />
          </div>

          <div className="col-span-12 xl:col-span-7">
            <DashboardRecentOrders />
          </div>
        </div>
      </>
    </UserContext.Provider>
  );
}
