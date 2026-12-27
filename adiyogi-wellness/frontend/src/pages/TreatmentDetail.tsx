import { ArticleView } from "@/components/Articles";
import { treatmentsPosts } from "@/data/treatmentsData";

const TreatmentDetail = () => <ArticleView posts={treatmentsPosts} base="/treatments" backLabel="All treatments" />;

export default TreatmentDetail;
