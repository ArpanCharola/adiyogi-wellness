import { ArticleView } from "@/components/Articles";
import { issuesPosts } from "@/data/issuesData";

const IssueDetail = () => <ArticleView posts={issuesPosts} base="/issues" backLabel="All issues" />;

export default IssueDetail;
