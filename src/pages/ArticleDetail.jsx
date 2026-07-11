/** @format */

import Banner from "../components/commons/articles/Banner";
import Information from "../components/commons/articles/Information";
import RelatedArticles from "../components/commons/articles/RelatedArticles";
import articles from "../data/articles";
import { useParams } from "react-router-dom";
import NotFound from "./NotFound";

const ArticleDetail = () => {
  const { articleId } = useParams();
  const article = articles.find((item) => item.id === Number(articleId));

  if (!article) {
    return <NotFound />;
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="max-w-4xl mx-auto px-6 py-12">
        <Banner title={article.title} cover={article.cover} />
        <Information article={article} />
        <RelatedArticles related={article.related} />
      </section>
    </div>
  );
};

export default ArticleDetail;
