import { FaSearch } from "react-icons/fa";
import articles from "../data/articles";
import ArticleCard from "../components/ui/ArticleCard";
import Title from "../components/commons/articles/Title";
import Search from "../components/commons/articles/Search";

const Article = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-8 py-10">
      {/* Article Title */}
      <Title/>

     <Search/>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
};

export default Article;
