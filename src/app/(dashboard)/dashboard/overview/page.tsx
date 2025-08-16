import AlertSection from "@/components/shared/dashboard/alert-section";
import AlertSection2 from "@/components/shared/dashboard/alert-section-2";
import IncomeCircle from "@/components/shared/dashboard/income-circle";
import OpenTasks from "@/components/shared/dashboard/open-tasks";
import PaymentCircle from "@/components/shared/dashboard/payment-circle";
import SurvivalTasks from "@/components/shared/dashboard/survival-tasks";
import UnDoneTasks from "@/components/shared/dashboard/un-done-tasks";
import WalletCard from "@/components/shared/dashboard/wallet-card";
import WishListContainer from "@/components/shared/dashboard/wish-list-container";

const OverViewPage = () => {
    return (
        <div className="w-full h-full flex-1">
            <AlertSection />
            <section className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 grid-rows-1 my-4 gap-3">
                <WalletCard />
                <IncomeCircle />
                <PaymentCircle />
                <UnDoneTasks />
            </section>

            <AlertSection2 />

            <section className="grid grid-cols-1 xl:grid-cols-2 grid-rows-1 my-5 gap-3">
                <OpenTasks />
                <SurvivalTasks />
            </section>

            <section className="grid grid-cols-1 grid-rows-1">
                <WishListContainer />
            </section>
        </div>
    );
};

export default OverViewPage;
