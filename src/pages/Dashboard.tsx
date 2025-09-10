import { Layout } from "@/components/layout/Layout";
import { BorrowerPipeline } from "@/components/borrower/BorrowerPipeline";
import { BorrowerDetails } from "@/components/borrower/BorrowerDetails";
import { BrokerOverview } from "@/components/broker/BrokerOverview";

export function Dashboard() {
  return (
    <Layout>
      <div className="lg:col-span-1">
        <BorrowerPipeline />
      </div>
      <div className="lg:col-span-1">
        <BorrowerDetails />
      </div>
      <div className="lg:col-span-1">
        <BrokerOverview />
      </div>
    </Layout>
  );
}
