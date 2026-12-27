import { ArticleList } from "@/components/Articles";
import { issuesPosts } from "@/data/issuesData";

const Issues = () => (
  <ArticleList
    posts={issuesPosts}
    base="/issues"
    title="Understanding what you're facing"
    intro="Common mental health challenges, explained clearly and without jargon."
    other={{ to: "/treatments", label: "Explore treatments" }}
  />
);

export default Issues;
