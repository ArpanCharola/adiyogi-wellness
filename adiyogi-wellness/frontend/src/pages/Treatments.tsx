import { ArticleList } from "@/components/Articles";
import { treatmentsPosts } from "@/data/treatmentsData";

const Treatments = () => (
  <ArticleList
    posts={treatmentsPosts}
    base="/treatments"
    title="Paths to healing"
    intro="What therapies like CBT, DBT, psychoeducation and art therapy involve, written for people rather than textbooks."
    other={{ to: "/issues", label: "Read about issues" }}
  />
);

export default Treatments;
