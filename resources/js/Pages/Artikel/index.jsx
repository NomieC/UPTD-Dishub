import React, { useEffect, useState } from 'react';
import ArticleCard from '../../Components/ArticleCard';
import Footer from '@/Components/Footer/Footer';

function Main() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const fetchArticles = async () => {
      const response = await fetch('YOUR_API_ENDPOINT_HERE');
      const data = await response.json();
      setArticles(data);
    };

    fetchArticles();
  }, []);

  return (
    <>
      <div className="container mx-auto">
        <h1 className="text-2xl font-bold">Artikel</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              title={article.title}
              description={article.description}
              imageUrl={article.imageUrl}
            />
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Main;
